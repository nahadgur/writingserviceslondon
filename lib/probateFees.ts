// England and Wales, standard first grant, current from 13 July 2026.
export const PROBATE_FEE_URL = 'https://www.gov.uk/applying-for-probate/fees';
export const PROBATE_THRESHOLD = 5000;
export const PROBATE_APPLICATION_FEE = 526;
export const PROBATE_COPY_AT_APPLICATION = 2;
export const PROBATE_COPY_AFTER_SUBMISSION = 16;

export const probateApplicationFee = (assessedEstateValue: number) =>
  assessedEstateValue > PROBATE_THRESHOLD ? PROBATE_APPLICATION_FEE : 0;

export const probateFeesSummary = 'In England and Wales, the standard first grant application costs £526 if the assessed estate value is over £5,000. At £5,000 or less, the first application fee is £0. Extra copies cost £2 each when ordered with the application or £16 each after submission. Any professional fees are separate.';
