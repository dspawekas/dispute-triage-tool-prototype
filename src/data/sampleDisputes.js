export const DISPUTE_CATEGORIES = [
  'Failed Payment',
  'Duplicate Charge',
  'Refund Not Received',
  'Incorrect Amount',
  'Card Declined Incorrectly',
  'Other'
];

export const DISPUTE_STATUSES = [
  'Open',
  'Investigating',
  'Resolved'
];

export const INITIAL_DISPUTES = [
  {
    id: 'DISP-101',
    transactionId: 'TXN-84920',
    date: '2026-08-25',
    customerName: 'PT Maju Bersama Logistik',
    category: 'Failed Payment',
    amount: 14500000,
    currency: 'IDR',
    description: 'Buyer transferred via BCA Virtual Account, funds debited from bank statement but invoice remains Unpaid in Paper.id dashboard.',
    status: 'Open',
    priority: 'Critical',
    paymentMethod: 'BCA Virtual Account',
    reportedBy: 'Finance Ops (Internal)',
    assignedTo: 'Andi Pratama',
    timeline: [
      { timestamp: '2026-08-25 09:30', author: 'System / Ops', note: 'Dispute logged from supplier escalation ticket #4829.' },
      { timestamp: '2026-08-25 10:15', author: 'Andi Pratama', note: 'Checked bank aggregator mutation logs; payment inquiry returned timeout code 504.' }
    ]
  },
  {
    id: 'DISP-102',
    transactionId: 'TXN-84881',
    date: '2026-08-24',
    customerName: 'CV Sinar Abadi Raya',
    category: 'Duplicate Charge',
    amount: 8750000,
    currency: 'IDR',
    description: 'Customer card double billed for Invoice INV/2026/08/1192 within 12 seconds due to network retry latency.',
    status: 'Investigating',
    priority: 'High',
    paymentMethod: 'Credit Card (Visa)',
    reportedBy: 'Customer Support',
    assignedTo: 'Siti Rahma',
    timeline: [
      { timestamp: '2026-08-24 14:10', author: 'Customer Support', note: 'Customer attached twin debit notifications from issuing bank.' },
      { timestamp: '2026-08-24 15:00', author: 'Siti Rahma', note: 'Initiated duplicate charge reversal request with acquiring gateway partner.' }
    ]
  },
  {
    id: 'DISP-103',
    transactionId: 'TXN-84729',
    date: '2026-08-23',
    customerName: 'PT Nusantara Steel Works',
    category: 'Failed Payment',
    amount: 45000000,
    currency: 'IDR',
    description: 'Mandiri Bill Payment completed at 23:45 WIB during midnight bank maintenance window; webhook dropped.',
    status: 'Open',
    priority: 'Critical',
    paymentMethod: 'Mandiri Bill Payment',
    reportedBy: 'Customer Support',
    assignedTo: 'Ops Lead',
    timeline: [
      { timestamp: '2026-08-23 23:55', author: 'System', note: 'Automatic webhook callback failed with 3 retries.' },
      { timestamp: '2026-08-24 08:00', author: 'Ops Lead', note: 'Awaiting manual bank settlement file for reconciliation.' }
    ]
  },
  {
    id: 'DISP-104',
    transactionId: 'TXN-84610',
    date: '2026-08-22',
    customerName: 'Toko Sumber Pangan',
    category: 'Refund Not Received',
    amount: 3200000,
    currency: 'IDR',
    description: 'Refund for cancelled PO-992 approved on Aug 18th but still has not arrived in customer account after 5 business days.',
    status: 'Investigating',
    priority: 'Medium',
    paymentMethod: 'Bank Transfer (BNI)',
    reportedBy: 'Dispute Team',
    assignedTo: 'Budi Santoso',
    timeline: [
      { timestamp: '2026-08-22 11:20', author: 'Dispute Team', note: 'Refund ticket escalated by seller.' },
      { timestamp: '2026-08-23 09:15', author: 'Budi Santoso', note: 'Disbursement partner returned pending status. Following up with payment ops.' }
    ]
  },
  {
    id: 'DISP-105',
    transactionId: 'TXN-84552',
    date: '2026-08-21',
    customerName: 'PT Prima Digital Solusindo',
    category: 'Card Declined Incorrectly',
    amount: 19800000,
    currency: 'IDR',
    description: 'Corporate Mastercad declined with code 05 (Do Not Honor) despite active 3DS OTP verification passed.',
    status: 'Resolved',
    priority: 'Medium',
    paymentMethod: 'Corporate Credit Card',
    reportedBy: 'Sales Rep',
    assignedTo: 'Siti Rahma',
    timeline: [
      { timestamp: '2026-08-21 16:30', author: 'Sales Rep', note: 'Buyer attempted payout for batch invoice #8843.' },
      { timestamp: '2026-08-22 10:00', author: 'Siti Rahma', note: 'Identified 3DS velocity risk filter false-positive on gateway end; whitelisted merchant and reprocessed successfully.' }
    ]
  },
  {
    id: 'DISP-106',
    transactionId: 'TXN-84490',
    date: '2026-08-20',
    customerName: 'CV Mitra Makmur',
    category: 'Incorrect Amount',
    amount: 1250000,
    currency: 'IDR',
    description: 'Payment gateway deducted administrative fee twice from final settled amount, resulting in short payment to vendor.',
    status: 'Resolved',
    priority: 'Low',
    paymentMethod: 'QRIS Dynamic',
    reportedBy: 'Accounting',
    assignedTo: 'Andi Pratama',
    timeline: [
      { timestamp: '2026-08-20 13:00', author: 'Accounting', note: 'Reconciliation mismatch of Rp 12.500 noted in daily journal.' },
      { timestamp: '2026-08-20 17:30', author: 'Andi Pratama', note: 'Discrepancy credited via manual settlement balance adjustment.' }
    ]
  },
  {
    id: 'DISP-107',
    transactionId: 'TXN-84312',
    date: '2026-08-19',
    customerName: 'PT Anugerah Jaya Sentosa',
    category: 'Failed Payment',
    amount: 62000000,
    currency: 'IDR',
    description: 'High-value enterprise invoice payment failed at clearing switch; customer funds floating in intermediate escrow account.',
    status: 'Open',
    priority: 'Critical',
    paymentMethod: 'BI-FAST',
    reportedBy: 'Key Account Manager',
    assignedTo: 'Ops Lead',
    timeline: [
      { timestamp: '2026-08-19 15:40', author: 'KAM', note: 'VIP client enterprise payment blocked.' },
      { timestamp: '2026-08-19 16:10', author: 'Ops Lead', note: 'Direct tracer opened with switching institution.' }
    ]
  },
  {
    id: 'DISP-108',
    transactionId: 'TXN-84201',
    date: '2026-08-18',
    customerName: 'Koperasi Karyawan Harapan',
    category: 'Other',
    amount: 4800000,
    currency: 'IDR',
    description: 'Payment proof uploaded by customer is illegible; virtual account expired prior to fund transfer attempt.',
    status: 'Resolved',
    priority: 'Low',
    paymentMethod: 'Permata Virtual Account',
    reportedBy: 'Customer Support',
    assignedTo: 'Budi Santoso',
    timeline: [
      { timestamp: '2026-08-18 10:00', author: 'Customer Support', note: 'Customer requested manual reconciliation.' },
      { timestamp: '2026-08-18 14:00', author: 'Budi Santoso', note: 'Issued new payment link; customer completed payment on re-generated VA.' }
    ]
  },
  {
    id: 'DISP-109',
    transactionId: 'TXN-84115',
    date: '2026-08-17',
    customerName: 'PT Global Niaga Perkasa',
    category: 'Refund Not Received',
    amount: 15600000,
    currency: 'IDR',
    description: 'Overpayment refund requested on Aug 10, approval completed internally but outbound batch disbursement failed on partner API.',
    status: 'Open',
    priority: 'High',
    paymentMethod: 'Bank Transfer (BCA)',
    reportedBy: 'Finance Ops (Internal)',
    assignedTo: 'Siti Rahma',
    timeline: [
      { timestamp: '2026-08-17 11:00', author: 'Finance Ops', note: 'Flagged during weekly pending refund audit.' }
    ]
  },
  {
    id: 'DISP-110',
    transactionId: 'TXN-83990',
    date: '2026-08-16',
    customerName: 'CV Berkah Teknik',
    category: 'Failed Payment',
    amount: 28400000,
    currency: 'IDR',
    description: 'Payment status stuck on "Pending Verification" after customer transferred via BRI VA; webhook signature mismatch error.',
    status: 'Investigating',
    priority: 'High',
    paymentMethod: 'BRI Virtual Account',
    reportedBy: 'Ops Monitoring Bot',
    assignedTo: 'Andi Pratama',
    timeline: [
      { timestamp: '2026-08-16 18:20', author: 'Ops Monitoring Bot', note: 'Alert: Webhook HMAC signature failure on endpoint /v1/callbacks/bri.' },
      { timestamp: '2026-08-17 09:00', author: 'Andi Pratama', note: 'Engineering patched secret rotation issue; verifying remaining 3 affected transactions.' }
    ]
  }
];
