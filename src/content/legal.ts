/*
  Policy pages. Drafts for review by a lawyer before launch.
  The policy numbers below (return window, shipping fee, COD limit) are the defaults agreed on
  5 Dec 2026 and are kept here, in one place, so the pages, Help and checkout all read the same.
*/
export const policy = {
  returnWindowDays: 7,
  damageReportHours: 48,
  refundWorkingDays: "5 to 7",
  freeShippingAbove: 999,
  shippingFee: 60,
  dispatchDays: "1 to 2",
  deliveryDays: "3 to 7",
  codLimit: 5000,
  codFee: 49,
};

/* Placeholders show as "To be confirmed" until filled. */
export const business = {
  legalName: "Ziaam Corporation",
  address: "Saidabad, Hyderabad 500059, Telangana, India",
  gstin: "",
  grievanceOfficer: { name: "", email: "ziaamcorporation@gmail.com", phone: "+91 85558 19889" },
  jurisdiction: "Hyderabad, Telangana",
  updated: "5 December 2026",
};

export type Block = string | { list: string[] };
export type LegalPage = { slug: string; title: string; description: string; intro: string; sections: { h: string; body: Block[] }[] };

const inr = (n: number) => "₹" + n.toLocaleString("en-IN");
const p = policy;

export const legalPages: LegalPage[] = [
  {
    slug: "privacy",
    title: "Privacy policy",
    description: "How UMMA Supplements collects, uses and protects your personal data, and your rights under India's DPDP Act.",
    intro:
      "This policy explains what personal data we collect when you visit ummasupplements.com or buy from us, why we collect it, who we share it with and the rights you have under India's Digital Personal Data Protection Act, 2023.",
    sections: [
      {
        h: "Who we are",
        body: [
          `UMMA Supplements is run by ${business.legalName}, ${business.address} ("we", "us"). We decide how and why your personal data is used, and we are responsible for it.`,
        ],
      },
      {
        h: "What we collect",
        body: [
          {
            list: [
              "Details you give us: your name, email, phone number and delivery address, and anything you write to us.",
              "Order details: what you bought, when, the amount, and whether payment succeeded. Card, UPI and bank details are handled by our payment partner, Razorpay; we never see or store them.",
              "Sign-in details: if you sign in with Google, your name, email and profile picture from your Google account.",
              "Device and usage data: pages visited, device type and approximate location from your IP address. Analytics and advertising cookies are only used if you agree to them.",
            ],
          },
        ],
      },
      {
        h: "Why we use it",
        body: [
          {
            list: [
              "To take, pack, ship and deliver your order, and to handle returns and refunds.",
              "To send order updates by email, SMS or WhatsApp.",
              "To answer your questions and complaints.",
              "To issue and check discount codes, and to prevent fraud and misuse.",
              "To keep tax and accounting records, as the law requires.",
              "With your consent only: to send offers and reminders, and to measure and improve our website and ads.",
            ],
          },
          "You can withdraw consent for marketing at any time, using the unsubscribe link in any email, by replying STOP on WhatsApp or SMS, or by writing to us. Withdrawing consent does not affect orders already placed.",
        ],
      },
      {
        h: "Who we share it with",
        body: [
          "We share only what each partner needs to do its job, and we do not sell your personal data.",
          {
            list: [
              "Payment: Razorpay, to process payments and refunds.",
              "Delivery: Shiprocket and its courier partners, to deliver your order.",
              "Messaging: our email, SMS and WhatsApp providers, to send you updates.",
              "Hosting and storage: the providers that run our website and database.",
              "Analytics and advertising, such as Google and Meta, only if you accept those cookies.",
              "Government authorities, where the law requires it.",
            ],
          },
          "Some of these providers may store data on servers outside India, under contracts that protect it.",
        ],
      },
      {
        h: "How long we keep it",
        body: [
          "We keep order and invoice records for as long as tax and accounting laws require. Other personal data is deleted when it is no longer needed for the purpose it was collected for, or when you ask us to delete it, unless the law requires us to keep it.",
        ],
      },
      {
        h: "Your rights",
        body: [
          {
            list: [
              "Ask what personal data we hold about you and how we use it.",
              "Ask us to correct, complete or update it.",
              "Ask us to delete it, where we no longer need to keep it.",
              "Withdraw consent you have given.",
              "Nominate someone to exercise these rights for you in case of death or incapacity.",
              "Complain to our grievance officer, and then to the Data Protection Board of India if you are not satisfied.",
            ],
          },
          "To use any of these rights, write to our grievance officer at the address below.",
        ],
      },
      {
        h: "Cookies",
        body: [
          "Essential cookies keep your cart, country choice and sign-in working, and are always on. Analytics and advertising cookies are used only if you choose 'Accept all' in the cookie banner. You can change your choice by clearing cookies for our site.",
        ],
      },
      {
        h: "Children",
        body: [
          "Our website is meant for adults. We do not knowingly collect personal data from anyone under 18 without the consent of a parent or guardian.",
        ],
      },
      {
        h: "Security",
        body: [
          "We use encrypted connections, access controls and trusted providers to protect your data. If a breach affects your personal data, we will tell you and the authorities as the law requires.",
        ],
      },
      {
        h: "Changes to this policy",
        body: ["We will post any changes on this page with a new date. Important changes will also be emailed to customers."],
      },
    ],
  },
  {
    slug: "terms",
    title: "Terms and conditions",
    description: "The terms that apply when you use ummasupplements.com and buy from UMMA Supplements.",
    intro: `These terms apply when you use ummasupplements.com and when you buy from us. The website is run by ${business.legalName}, ${business.address}. By placing an order you agree to these terms.`,
    sections: [
      {
        h: "Our products",
        body: [
          "Our collagen, gelatin and daily nutrition products are food supplements. They are not medicines and are not intended to diagnose, treat, cure or prevent any disease. Read the label before use. If you are pregnant, breastfeeding, taking medicine or under medical care, ask your doctor first.",
          "Product photos are for illustration. The pack you receive may differ slightly, but its contents will match the label.",
        ],
      },
      {
        h: "Prices and payment",
        body: [
          "Prices are in Indian rupees and include GST. Shipping and any cash-on-delivery fee are shown at checkout before you pay.",
          "We may change prices at any time, but the price you see at checkout is the price you pay for that order. If a price is shown wrongly by mistake, we will contact you before shipping and you may cancel for a full refund.",
          "Online payments are processed by Razorpay. Cash on delivery is offered on eligible pincodes, as described in our shipping policy.",
        ],
      },
      {
        h: "Orders",
        body: [
          "Your order is accepted when we send you an order confirmation. We may decline or cancel an order if a product is out of stock, the address cannot be served, the order looks fraudulent, or a discount code has been misused. If you have paid, we refund you in full.",
        ],
      },
      {
        h: "Discount codes",
        body: [
          "Each code is single-use unless stated, cannot be exchanged for cash, cannot be combined with other codes unless stated, and expires on the date given. We may cancel codes that are shared publicly against their terms or used fraudulently.",
        ],
      },
      {
        h: "Shipping, cancellations, returns and refunds",
        body: ["These are covered in our shipping policy and our cancellation, returns and refunds policy, which form part of these terms."],
      },
      {
        h: "Your account",
        body: ["Keep your sign-in secure. You are responsible for orders placed through your account. Tell us at once if you think someone else has used it."],
      },
      {
        h: "Reviews",
        body: [
          "Reviews must be honest and about your own experience. We publish reviews only from verified buyers, and we may remove reviews that are abusive, off-topic or make medical claims. We never edit what a review says.",
        ],
      },
      {
        h: "Our content",
        body: ["The text, photos, videos, logo and design of this website belong to us. You may not copy or reuse them without our written permission."],
      },
      {
        h: "Liability",
        body: [
          "We are responsible for supplying products that match their description and are fit for sale. We are not liable for losses that were not foreseeable, or for misuse of a product against its label. Nothing in these terms limits your rights under the Consumer Protection Act, 2019.",
        ],
      },
      {
        h: "Law and disputes",
        body: [`These terms are governed by the laws of India. Disputes are subject to the courts at ${business.jurisdiction}. Please contact our grievance officer first; most problems can be solved quickly.`],
      },
    ],
  },
  {
    slug: "shipping-policy",
    title: "Shipping policy",
    description: "Delivery areas, times, charges and cash on delivery for UMMA Supplements orders.",
    intro: "We deliver across India through Shiprocket and its courier partners.",
    sections: [
      {
        h: "Where we deliver",
        body: ["We deliver to most pincodes in India. Enter your pincode at checkout to see whether we deliver there and when. We do not ship outside India yet."],
      },
      {
        h: "How long it takes",
        body: [
          `Orders are packed and handed to the courier within ${p.dispatchDays} working days. Delivery usually takes ${p.deliveryDays} working days after dispatch, depending on your location. Remote areas can take longer.`,
        ],
      },
      {
        h: "Shipping charges",
        body: [`Shipping is free on orders of ${inr(p.freeShippingAbove)} or more. Below that, shipping costs ${inr(p.shippingFee)} per order. The charge is shown at checkout before you pay.`],
      },
      {
        h: "Cash on delivery",
        body: [
          `Cash on delivery is available on eligible pincodes for orders up to ${inr(p.codLimit)}, with a ${inr(p.codFee)} fee. We may ask you to confirm a COD order by WhatsApp or a one-time code before we ship it. We may stop offering COD to customers who refuse delivery of COD orders.`,
        ],
      },
      {
        h: "Tracking",
        body: ["When your order ships, we send a tracking link by email and WhatsApp or SMS."],
      },
      {
        h: "If delivery fails",
        body: [
          "The courier will try to deliver more than once. If the order comes back to us because the address was wrong or no one was available, we will contact you to resend it, which may carry a shipping charge, or refund a prepaid order less the shipping cost.",
        ],
      },
      {
        h: "Damaged packages",
        body: [`If your parcel arrives damaged or open, please take photos and tell us within ${p.damageReportHours} hours of delivery. We will replace the order or refund it in full.`],
      },
    ],
  },
  {
    slug: "refund-policy",
    title: "Cancellation, returns and refunds",
    description: "How to cancel an order, return a product and get a refund from UMMA Supplements.",
    intro: "We want you to be happy with every order. Here is how cancellations, returns and refunds work.",
    sections: [
      {
        h: "Cancelling an order",
        body: ["You can cancel free of charge at any time before your order ships. Message us on WhatsApp or email with your order number. Once an order has shipped, it can no longer be cancelled, but it may be returned as described below."],
      },
      {
        h: "Returns",
        body: [
          `Unopened products in their original sealed packaging can be returned within ${p.returnWindowDays} days of delivery.`,
          "For hygiene and safety, opened food supplements cannot be returned, unless they arrived damaged, wrong or past their best-before date.",
        ],
      },
      {
        h: "Damaged, wrong or expired items",
        body: [`Tell us within ${p.damageReportHours} hours of delivery, with photos of the product and packaging. We will send a replacement or refund you in full, including shipping, and arrange the pickup at no cost to you.`],
      },
      {
        h: "How to start a return",
        body: [
          {
            list: [
              "Message us on WhatsApp or email with your order number and the reason.",
              "We confirm within two working days and arrange a pickup where available.",
              "Once the product reaches us and passes inspection, we approve your refund.",
            ],
          },
        ],
      },
      {
        h: "Refunds",
        body: [
          `Approved refunds for prepaid orders go back to your original payment method within ${p.refundWorkingDays} working days. Refunds for cash-on-delivery orders are paid by UPI or bank transfer to an account you give us.`,
          "Shipping and cash-on-delivery fees are refunded only when the return is due to our mistake: a damaged, wrong or expired product.",
        ],
      },
    ],
  },
];
