type EstateTool = {
  slug: string; title: string; description: string; guidance: string;
  guide: string; guideLabel: string; service: string; serviceLabel: string;
  source: string; sourceLabel: string;
};

export const estateTools: Record<string, EstateTool> = {
  iht: {
    slug: 'inheritance-tax-calculator', title: 'Inheritance tax calculator',
    description: 'Estimate inheritance tax for a straightforward estate using England and Wales planning assumptions.',
    guidance: 'This estimate is for a straightforward scenario. Joint ownership, lifetime gifts, exempt beneficiaries, trusts, the charity rate and business or agricultural relief can change the amount.',
    guide: '/guides/inheritance-tax-guide-london/', guideLabel: 'Read the inheritance tax guide',
    service: '/services/estate-planning/', serviceLabel: 'Estate planning services',
    source: 'https://www.gov.uk/inheritance-tax', sourceLabel: 'GOV.UK inheritance tax guidance',
  },
  intestacy: {
    slug: 'who-would-inherit-my-estate', title: 'Who would inherit my estate?',
    description: 'Explore who may inherit if you die without a will in England and Wales.',
    guidance: 'The tool covers common family scenarios, not disputes or every family tree. Enter only assets subject to intestacy. Joint assets passing by survivorship and some nominated benefits may pass separately.',
    guide: '/guides/intestacy-rules-uk/', guideLabel: 'Read the intestacy rules guide',
    service: '/services/single-will/', serviceLabel: 'Single wills',
    source: 'https://www.gov.uk/inherits-someone-dies-without-will', sourceLabel: 'Use the official GOV.UK intestacy checker',
  },
  review: {
    slug: 'will-health-check', title: 'Will health check',
    description: 'Check which life changes are worth discussing at a will review in England and Wales.',
    guidance: 'Use the results as a discussion checklist. This tool does not read your will and cannot determine whether it is valid or how any gift will take effect.',
    guide: '/guides/updating-your-will/', guideLabel: 'Read the guide to updating a will',
    service: '/services/single-will/', serviceLabel: 'Single wills',
    source: 'https://www.gov.uk/make-will/updating-your-will', sourceLabel: 'GOV.UK guidance on updating a will',
  },
  'will-cost': {
    slug: 'will-writing-cost-calculator', title: 'Will writing cost calculator',
    description: 'Work out the total of a quoted will writing fee, extras and VAT before you instruct a provider.',
    guidance: 'The total is based on the prices you enter, not a site price or an independent market quote. Ask whether revisions, signing support, storage, advice and VAT are included. The provider charges you directly.',
    guide: '/guides/how-to-write-a-will-in-london/', guideLabel: 'Read the will writing guide',
    service: '/services/single-will/', serviceLabel: 'Single wills',
    source: 'https://www.moneyhelper.org.uk/en/family-and-care/death-and-bereavement/using-a-solicitor-to-write-your-will.html', sourceLabel: 'MoneyHelper guidance on using a solicitor',
  },
  'lpa-checklist': {
    slug: 'lpa-checklist', title: 'Lasting power of attorney checklist',
    description: 'Compare the two types of lasting power of attorney and prepare what you need to discuss or apply.',
    guidance: 'This checklist applies to England and Wales. Completing it does not make or register an LPA. If the person no longer has capacity to make one, seek advice about the available options.',
    guide: '/guides/lasting-power-of-attorney-guide/', guideLabel: 'Read the LPA guide',
    service: '/services/lasting-power-of-attorney/', serviceLabel: 'Lasting power of attorney services',
    source: 'https://www.gov.uk/power-of-attorney/make-lasting-power', sourceLabel: 'GOV.UK guidance on making an LPA',
  },
  'estate-value': {
    slug: 'estate-value-calculator', title: 'Estate value calculator',
    description: 'Add property, cash, investments, business interests and other assets, then subtract the liabilities you enter.',
    guidance: 'Enter your estimated shares of joint assets and liabilities rather than the whole value. The result is a planning total, not a probate valuation, advice on ownership or the amount subject to inheritance tax.',
    guide: '/guides/inheritance-tax-guide-london/', guideLabel: 'Read the inheritance tax guide',
    service: '/services/estate-planning/', serviceLabel: 'Estate planning services',
    source: 'https://www.gov.uk/valuing-estate-of-someone-who-died/estimate-estate-value', sourceLabel: 'GOV.UK guidance on valuing an estate after a death',
  },
  'executor-checklist': {
    slug: 'executor-checklist', title: 'Executor checklist',
    description: 'Work through common executor responsibilities, from finding the will to preparing estate accounts.',
    guidance: 'This is a practical sequence for England and Wales, not a substitute for a grant or advice. Before distributing, check debts, tax, costs and any disputes or claims that could affect the estate.',
    guide: '/guides/probate-guide-london/', guideLabel: 'Read the probate guide',
    service: '/services/probate-support/', serviceLabel: 'Probate support',
    source: 'https://www.gov.uk/probate-estate/overview', sourceLabel: 'GOV.UK guidance on dealing with an estate',
  },
};
