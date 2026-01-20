import type { ProjectTemplate } from '../types';

export const projectTemplates: ProjectTemplate[] = [
  {
    title: 'File 2024 Taxes',
    description: 'Complete federal and state tax filing for 2024',
    steps: [
      { title: 'Gather W-2s', description: 'Collect W-2 forms from all employers' },
      { title: 'Collect 1099s', description: 'Gather 1099 forms for freelance income, interest, dividends' },
      { title: 'Review deductions', description: 'Compile receipts and documents for potential deductions' },
      { title: 'Choose tax software', description: 'Select and set up tax preparation software or service' },
      { title: 'File federal taxes', description: 'Complete and submit federal tax return' },
      { title: 'File state taxes', description: 'Complete and submit state tax return' },
    ],
  },
  {
    title: 'Green Card Application',
    description: 'Employment-based green card application process',
    steps: [
      { title: 'Gather documents', description: 'Collect passport, birth certificate, employment records' },
      { title: 'Complete I-140 form', description: 'Work with employer to file immigrant petition' },
      { title: 'Wait for priority date', description: 'Monitor visa bulletin for current priority date' },
      { title: 'Complete I-485 form', description: 'File adjustment of status application' },
      { title: 'Complete medical exam', description: 'Schedule and complete immigration medical exam' },
      { title: 'Attend biometrics appointment', description: 'Complete fingerprinting and photos at ASC' },
      { title: 'Prepare for interview', description: 'Review documents and prepare for USCIS interview' },
      { title: 'Attend interview', description: 'Complete green card interview at USCIS office' },
    ],
  },
  {
    title: 'Global Entry Application',
    description: 'Apply for Global Entry trusted traveler program',
    steps: [
      { title: 'Create TTP account', description: 'Register at Trusted Traveler Programs website' },
      { title: 'Complete application', description: 'Fill out online application form' },
      { title: 'Pay application fee', description: 'Submit $100 application fee' },
      { title: 'Wait for conditional approval', description: 'Application review typically takes 2-3 months' },
      { title: 'Schedule interview', description: 'Book interview at Global Entry Enrollment Center' },
      { title: 'Attend interview', description: 'Complete in-person interview with CBP officer' },
    ],
  },
  {
    title: 'Passport Renewal',
    description: 'Renew US passport by mail',
    steps: [
      { title: 'Check eligibility', description: 'Verify you can renew by mail (Form DS-82)' },
      { title: 'Gather documents', description: 'Collect current passport, photo, and payment' },
      { title: 'Take passport photo', description: 'Get compliant 2x2 inch passport photo' },
      { title: 'Complete DS-82 form', description: 'Fill out passport renewal application' },
      { title: 'Calculate fees', description: 'Determine passport book/card fees ($130-$190)' },
      { title: 'Mail application', description: 'Send application via USPS or expedited service' },
      { title: 'Track application', description: 'Monitor status online at travel.state.gov' },
    ],
  },
];
