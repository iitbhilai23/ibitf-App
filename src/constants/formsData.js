import LeaveForm from '../assets/PDF/staff-forms/Leave-Application-Form.pdf';
import CPDAForm from '../assets/PDF/staff-forms/CPDA-Form.pdf';
import NoDuesForm from '../assets/PDF/staff-forms/No-dues-Form.pdf';
import PurchaseRequisitionForm from '../assets/PDF/staff-forms/Purchase-Requisition-Form-for-tender-NIQ.pdf';
import ReimbursementForm from '../assets/PDF/staff-forms/Re-imbursement-Form-IBITF.pdf';
import CabRequisitionForm from '../assets/PDF/staff-forms/Revised-Cab-Requistion-Form.pdf';
import ShortTermVisitForm from '../assets/PDF/staff-forms/Short-Term-Visit-Accommodation-Form.pdf';
import TemporaryAdvanceForm from '../assets/PDF/staff-forms/Temporary-Advance-Form.pdf';
import TravellingAllowanceBillForm from '../assets/PDF/staff-forms/Travelling-Allowance-Bill-IBITF.pdf';  


export const formCategories = [
  {
    id: 'staff',
    title: 'Staff Forms',
    isActive: true,
    showWhenEmpty: true,
  },
];

// Add approved PDF imports above and reference the imported value in fileUrl.
// The Forms page renders this data dynamically, shows only active entries,
// and sorts by displayOrder.
export const formsData = [
  {
    id: 'leave-application-form',
    category: 'staff',
    title: 'Leave Application Form',
    description: '',
    fileName: 'Leave-Application-Form.pdf',
    fileUrl: LeaveForm,
    fileType: 'PDF',
    isActive: true,
    displayOrder: 1,
  },
  {
    id: 'REQUEST-FOR-APPROVAL-OF-JOURNEY-AND-T-A-ADVANCE',
    category: 'staff',
    title: 'REQUEST FOR APPROVAL OF JOURNEY AND T.A. ADVANCE',
    description: '',
    fileName: 'CPDA-Form.pdf',
    fileUrl: CPDAForm,
    fileType: 'PDF',
    isActive: true,
    displayOrder: 2,
  },
  {
    id: 'NO-DEMAND-CERTIFICATE-NO-DUES-CERTIFICATE-FORM',
    category: 'staff',
    title: 'No Demand Certificate/No Dues Certificate Form',
    description: '',
    fileName: 'No-dues-Form.pdf',
    fileUrl: NoDuesForm,
    fileType: 'PDF',
    isActive: true,
    displayOrder: 3,
  },
  {
    id: 'purchase-requisition-form',
    category: 'staff',
    title: 'Purchase Requisition Form',
    description: '',
    fileName: 'Purchase-Requisition-Form-for-tender-NIQ.pdf',
    fileUrl: PurchaseRequisitionForm,
    fileType: 'PDF',
    isActive: true,
    displayOrder: 4,
  },
  {
    id: 'Reimbursement-of-Expenditure-Form',
    category: 'staff',
    title: 'Reimbursement of Expenditure Form',
    description: '',
    fileName: 'Re-imbursement-Form-IBITF.pdf',
    fileUrl: ReimbursementForm,
    fileType: 'PDF',
    isActive: true,
    displayOrder: 5,
  },
  {
    id: 'REQUISITION-FORM-FOR-CAB-SERVICE',
    category: 'staff',
    title: 'REQUISITION FORM FOR CAB SERVICE Form',
    description: '',
    fileName: 'Revised-Cab-Requistion-Form.pdf',
    fileUrl: CabRequisitionForm,
    fileType: 'PDF',
    isActive: true,
    displayOrder: 6,
  },
  {
    id: 'APPLICATION-FORM-FOR-SHORT-TERM-VISIT-STV',
    category: 'staff',
    title: 'Application Form for Short-Term Visit (STV)',
    description: '',
    fileName: 'Short-Term-Visit-Accommodation-Form.pdf',
    fileUrl: ShortTermVisitForm,
    fileType: 'PDF',
    isActive: true,
    displayOrder: 7,
  },
  {
    id: 'TEMPORARY-ADVANCE-PAY-ORDER-FORM',
    category: 'staff',
    title: 'Temporary Advance/Pay Order(Purchases/Services) Form',
    description: '',
    fileName: 'Temporary-Advance-Form.pdf',
    fileUrl: TemporaryAdvanceForm,
    fileType: 'PDF',
    isActive: true,
    displayOrder: 8,
  },
  {
    id: 'TRAVELING-ALLOWANCE-BILL-FORM',
    category: 'staff',
    title: 'Traveling Allowance Bill Form',
    description: '',
    fileName: 'Travelling-Allowance-Bill-IBITF.pdf',
    fileUrl: TravellingAllowanceBillForm,
    fileType: 'PDF',
    isActive: true,
    displayOrder: 9,
  },
];
