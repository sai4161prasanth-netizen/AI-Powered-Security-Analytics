/**
 * AcademicReportPage.test.jsx
 *
 * Component tests for the Objective 2 Academic Report page.
 * Verifies: metric banner, author roster, evaluation table, print button,
 * editable header fields — all listed features in objective-2-evidence.md.
 */

import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import AcademicReportPage from '../components/AcademicReportPage';

// Suppress Tailwind / CSS parse noise in jsdom
vi.stubGlobal('CSS', { supports: () => false });

const MOCK_METRICS = {
  totalRawCount: 65,
  deduplicatedCount: 5,
  noiseReductionRatio: '92.3',
  hoursSaved: '4.2',
  compressionRatio: '13.0:1',
};

const EMPTY_METRICS = {};

// ---------------------------------------------------------------------------
// Rendering with live metrics
// ---------------------------------------------------------------------------
describe('AcademicReportPage – live metrics banner', () => {
  it('renders without crashing with full metrics', () => {
    render(<AcademicReportPage metrics={MOCK_METRICS} />);
  });

  it('renders without crashing with no metrics prop (uses defaults)', () => {
    render(<AcademicReportPage />);
  });

  it('displays totalRawCount in the metrics banner', () => {
    render(<AcademicReportPage metrics={MOCK_METRICS} />);
    expect(screen.getAllByText('65').length).toBeGreaterThanOrEqual(1);
  });

  it('displays deduplicatedCount in the metrics banner', () => {
    render(<AcademicReportPage metrics={MOCK_METRICS} />);
    expect(screen.getAllByText('5').length).toBeGreaterThanOrEqual(1);
  });

  it('displays noiseReductionRatio with % suffix', () => {
    render(<AcademicReportPage metrics={MOCK_METRICS} />);
    expect(screen.getByText('92.3%')).toBeInTheDocument();
  });

  it('displays hoursSaved with ~ prefix', () => {
    render(<AcademicReportPage metrics={MOCK_METRICS} />);
    expect(screen.getByText('~4.2 h')).toBeInTheDocument();
  });

  it('displays compressionRatio', () => {
    render(<AcademicReportPage metrics={MOCK_METRICS} />);
    expect(screen.getByText('13.0:1')).toBeInTheDocument();
  });

  it('shows the LIVE RUN-TIME banner heading', () => {
    render(<AcademicReportPage metrics={MOCK_METRICS} />);
    expect(screen.getByText(/LIVE RUN-TIME DEDUPLICATION METRICS/i)).toBeInTheDocument();
  });
});

// ---------------------------------------------------------------------------
// Author roster
// ---------------------------------------------------------------------------
describe('AcademicReportPage – author roster', () => {
  it('displays all 4 authors', () => {
    render(<AcademicReportPage metrics={MOCK_METRICS} />);
    expect(screen.getByText('K. Teja Tarun Srinivas')).toBeInTheDocument();
    expect(screen.getByText('P. Bharath Kumar')).toBeInTheDocument();
    expect(screen.getByText('G. Phanindra')).toBeInTheDocument();
    expect(screen.getByText('P. Sai Prashanth')).toBeInTheDocument();
  });

  it('displays all 4 roll numbers', () => {
    render(<AcademicReportPage metrics={MOCK_METRICS} />);
    expect(screen.getByText('(2300080229)')).toBeInTheDocument();
    expect(screen.getByText('(2300080238)')).toBeInTheDocument();
    expect(screen.getByText('(2300080300)')).toBeInTheDocument();
    expect(screen.getByText('(2300080305)')).toBeInTheDocument();
  });

  it('displays the supervisor name in the guide field', () => {
    render(<AcademicReportPage metrics={MOCK_METRICS} />);
    expect(screen.getByDisplayValue('M J D EBNIEZER MARKAPURAPU')).toBeInTheDocument();
  });
});

// ---------------------------------------------------------------------------
// Evaluation table
// ---------------------------------------------------------------------------
describe('AcademicReportPage – evaluation table', () => {
  it('renders the 4-column header', () => {
    render(<AcademicReportPage metrics={MOCK_METRICS} />);
    expect(screen.getByText('Performance Metric')).toBeInTheDocument();
    expect(screen.getByText('Baseline (No Dedup)')).toBeInTheDocument();
    expect(screen.getByText('Design Target')).toBeInTheDocument();
    expect(screen.getByText('Live (Run-Time)')).toBeInTheDocument();
  });

  it('renders all 7 data rows', () => {
    render(<AcademicReportPage metrics={MOCK_METRICS} />);
    expect(screen.getByText('Raw Alert Volume (baseline feed)')).toBeInTheDocument();
    expect(screen.getByText('Deduplicated Incident Clusters')).toBeInTheDocument();
    expect(screen.getByText('Noise Suppression Ratio')).toBeInTheDocument();
    expect(screen.getByText('Analyst Hours Saved (est.)')).toBeInTheDocument();
    expect(screen.getByText('Critical Alert Loss')).toBeInTheDocument();
    expect(screen.getByText('Mean Time to Detect (MTTD)')).toBeInTheDocument();
    expect(screen.getByText('Alert Compression Ratio')).toBeInTheDocument();
  });
});

// ---------------------------------------------------------------------------
// Editable header fields
// ---------------------------------------------------------------------------
describe('AcademicReportPage – editable header fields', () => {
  it('renders the department input with correct default value', () => {
    render(<AcademicReportPage metrics={MOCK_METRICS} />);
    const input = document.getElementById('input-department');
    expect(input).not.toBeNull();
    expect(input.value).toBe('Department of AI & DS');
  });

  it('renders the build ID input', () => {
    render(<AcademicReportPage metrics={MOCK_METRICS} />);
    const input = document.getElementById('input-build-id');
    expect(input).not.toBeNull();
    expect(input.value).toBe('AIADS-CAP-2026 / Week 11');
  });

  it('allows editing the build ID field', () => {
    render(<AcademicReportPage metrics={MOCK_METRICS} />);
    const input = document.getElementById('input-build-id');
    fireEvent.change(input, { target: { value: 'AIADS-CAP-2026 / Week 12' } });
    expect(input.value).toBe('AIADS-CAP-2026 / Week 12');
  });

  it('allows editing the department field', () => {
    render(<AcademicReportPage metrics={MOCK_METRICS} />);
    const input = document.getElementById('input-department');
    fireEvent.change(input, { target: { value: 'Dept of Computer Science' } });
    expect(input.value).toBe('Dept of Computer Science');
  });
});

// ---------------------------------------------------------------------------
// Print / Export button
// ---------------------------------------------------------------------------
describe('AcademicReportPage – print button', () => {
  it('renders the print button with correct id', () => {
    render(<AcademicReportPage metrics={MOCK_METRICS} />);
    const btn = document.getElementById('btn-print-report');
    expect(btn).not.toBeNull();
  });

  it('calls window.print() when print button is clicked', () => {
    const printSpy = vi.spyOn(window, 'print').mockImplementation(() => {});
    render(<AcademicReportPage metrics={MOCK_METRICS} />);
    const btn = document.getElementById('btn-print-report');
    fireEvent.click(btn);
    expect(printSpy).toHaveBeenCalledTimes(1);
    printSpy.mockRestore();
  });
});

// ---------------------------------------------------------------------------
// Defaults / edge cases
// ---------------------------------------------------------------------------
describe('AcademicReportPage – edge cases', () => {
  it('renders 0 for all live metrics when props are missing', () => {
    render(<AcademicReportPage />);
    // Should render '0%' noise reduction and '~0 h' saved
    expect(screen.getByText('0%')).toBeInTheDocument();
    expect(screen.getByText('~0 h')).toBeInTheDocument();
  });
});
