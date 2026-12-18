import { CLINICAL_PROTOCOL_CONFIG } from '../config/clinicalProtocolConfig';
import { resolveClinicalGuidanceState } from '../clinical-guidance-state';

describe('clinical guidance approval state', () => {
  it('treats the pending protocol version and missing approval as awaiting approval', () => {
    expect(resolveClinicalGuidanceState(
      CLINICAL_PROTOCOL_CONFIG,
      { active: false, protocolVersion: null },
    )).toBe('awaiting_approval');
  });

  it('fails closed when startup verification is missing', () => {
    expect(resolveClinicalGuidanceState(CLINICAL_PROTOCOL_CONFIG, null)).toBe('unavailable');
  });

  it.each([
    { active: false, protocolVersion: 'PV-7-pending-physician-approval' },
    { active: true, protocolVersion: 'PV-OTHER' },
  ])('does not accept an invalid or mismatched startup verification', verification => {
    expect(resolveClinicalGuidanceState(CLINICAL_PROTOCOL_CONFIG, verification)).toBe('unavailable');
  });

  it('recognizes only a complete approved configuration matching verified startup approval', () => {
    const approvedConfiguration = {
      ...CLINICAL_PROTOCOL_CONFIG,
      validationStatus: 'approved' as const,
      activeProtocolVersion: 'PV-TEST-APPROVED',
      activeProtocolReviewerName: 'Authorized Reviewer',
      activeProtocolReviewerRole: 'physician',
      activeProtocolApprovalDate: '2026-12-15',
    };

    expect(resolveClinicalGuidanceState(
      approvedConfiguration,
      { active: true, protocolVersion: 'PV-TEST-APPROVED' },
    )).toBe('approved');
    expect(resolveClinicalGuidanceState(
      approvedConfiguration,
      { active: true, protocolVersion: 'PV-OTHER' },
    )).toBe('unavailable');
  });
});
