/**
 * deduplicationEngine.test.js
 *
 * Unit tests for the core deduplication engine functions.
 * Covers: tokenizeText, calculateSimilarity, runDeduplicationEngine
 */

import { describe, it, expect } from 'vitest';
import {
  tokenizeText,
  calculateSimilarity,
  runDeduplicationEngine,
} from '../data/deduplicationEngine';

// ---------------------------------------------------------------------------
// tokenizeText
// ---------------------------------------------------------------------------
describe('tokenizeText', () => {
  it('returns a Set', () => {
    const result = tokenizeText('Failed SSH login');
    expect(result).toBeInstanceOf(Set);
  });

  it('lowercases all tokens', () => {
    const result = tokenizeText('FAILED SSH LOGIN');
    expect(result.has('failed')).toBe(true);
    expect(result.has('login')).toBe(true);
  });

  it('filters tokens shorter than 3 characters', () => {
    const result = tokenizeText('a ab abc abcd');
    expect(result.has('a')).toBe(false);
    expect(result.has('ab')).toBe(false);
    expect(result.has('abc')).toBe(true);
    expect(result.has('abcd')).toBe(true);
  });

  it('strips punctuation and special characters', () => {
    const result = tokenizeText('alert! [CRITICAL]: brute-force');
    expect(result.has('alert')).toBe(true);
    expect(result.has('critical')).toBe(true);
    expect(result.has('brute-force')).toBe(true);
  });

  it('returns empty Set for empty string', () => {
    expect(tokenizeText('').size).toBe(0);
  });

  it('returns empty Set for null / undefined', () => {
    expect(tokenizeText(null).size).toBe(0);
    expect(tokenizeText(undefined).size).toBe(0);
  });
});

// ---------------------------------------------------------------------------
// calculateSimilarity
// ---------------------------------------------------------------------------
describe('calculateSimilarity', () => {
  const makeAlert = (overrides) => ({
    sourceIp: '1.2.3.4',
    host: 'server-01',
    category: 'Authentication Failure',
    signature: 'Failed SSH login',
    rawPayload: 'sshd: failed password for root',
    ...overrides,
  });

  it('returns 1.0 for identical alerts', () => {
    const a = makeAlert();
    expect(calculateSimilarity(a, a)).toBe(1.0);
  });

  it('returns a number between 0 and 1', () => {
    const a = makeAlert();
    const b = makeAlert({ signature: 'SQL injection attempt', rawPayload: 'GET /?id=1 OR 1=1', sourceIp: '9.9.9.9', host: 'web-01', category: 'Web Attack' });
    const score = calculateSimilarity(a, b);
    expect(score).toBeGreaterThanOrEqual(0);
    expect(score).toBeLessThanOrEqual(1.0);
  });

  it('boosts score when source IPs match', () => {
    const base = makeAlert({ signature: 'unrelated event', rawPayload: 'totally different payload xyz' });
    const sameIp = makeAlert({ signature: 'different event', rawPayload: 'completely unique content abc', host: 'other-host', category: 'Web Attack' });
    const diffIp = makeAlert({ signature: 'different event', rawPayload: 'completely unique content abc', host: 'other-host', category: 'Web Attack', sourceIp: '9.9.9.9' });
    expect(calculateSimilarity(base, sameIp)).toBeGreaterThan(calculateSimilarity(base, diffIp));
  });

  it('does not exceed 1.0 even with all field matches', () => {
    const a = makeAlert();
    const b = makeAlert();
    expect(calculateSimilarity(a, b)).toBeLessThanOrEqual(1.0);
  });
});

// ---------------------------------------------------------------------------
// runDeduplicationEngine
// ---------------------------------------------------------------------------
describe('runDeduplicationEngine', () => {
  const makeAlert = (id, overrides) => ({
    id,
    timestamp: new Date().toISOString(),
    sourceIp: '185.220.101.45',
    host: 'prod-server-01',
    category: 'Authentication Failure',
    signature: 'Failed SSH password for root from 185.220.101.45',
    rawPayload: `sshd: failed password for root from 185.220.101.45 port 49${id}`,
    severity: 'HIGH',
    mitreTactic: 'Credential Access',
    mitreTechnique: 'T1110.001',
    ...overrides,
  });

  it('returns empty clusters and zero metrics for empty input', () => {
    const result = runDeduplicationEngine([]);
    expect(result.clusters).toHaveLength(0);
    expect(result.metrics.totalRawCount).toBe(0);
    expect(result.metrics.noiseReductionRatio).toBe(0);
  });

  it('returns empty clusters and zero metrics for null input', () => {
    const result = runDeduplicationEngine(null);
    expect(result.clusters).toHaveLength(0);
  });

  it('groups identical-signature alerts into one cluster', () => {
    const alerts = [makeAlert('A1'), makeAlert('A2'), makeAlert('A3')];
    const result = runDeduplicationEngine(alerts, 0.65, 15);
    expect(result.clusters.length).toBeLessThan(alerts.length);
    expect(result.clusters.length).toBeGreaterThanOrEqual(1);
  });

  it('creates separate clusters for unrelated alerts', () => {
    const alert1 = makeAlert('B1');
    const alert2 = makeAlert('B2', {
      sourceIp: '9.9.9.9',
      host: 'web-server-99',
      category: 'Web Attack',
      signature: 'SQL injection GET /?id=1',
      rawPayload: 'sqlmap detected on web gateway',
    });
    const result = runDeduplicationEngine([alert1, alert2], 0.65, 15);
    expect(result.clusters.length).toBe(2);
  });

  it('metrics.totalRawCount equals the number of input alerts', () => {
    const alerts = [makeAlert('C1'), makeAlert('C2'), makeAlert('C3')];
    const result = runDeduplicationEngine(alerts);
    expect(result.metrics.totalRawCount).toBe(3);
  });

  it('noiseReductionRatio is between 0 and 100', () => {
    const alerts = [makeAlert('D1'), makeAlert('D2'), makeAlert('D3')];
    const result = runDeduplicationEngine(alerts, 0.65, 15);
    const ratio = parseFloat(result.metrics.noiseReductionRatio);
    expect(ratio).toBeGreaterThanOrEqual(0);
    expect(ratio).toBeLessThanOrEqual(100);
  });

  it('compressionRatio is a string in X.X:1 format', () => {
    const alerts = [makeAlert('E1'), makeAlert('E2')];
    const result = runDeduplicationEngine(alerts);
    expect(result.metrics.compressionRatio).toMatch(/^\d+(\.\d+)?:1$/);
  });

  it('hoursSaved is a non-negative number', () => {
    const alerts = [makeAlert('F1'), makeAlert('F2'), makeAlert('F3')];
    const result = runDeduplicationEngine(alerts);
    expect(parseFloat(result.metrics.hoursSaved)).toBeGreaterThanOrEqual(0);
  });
});
