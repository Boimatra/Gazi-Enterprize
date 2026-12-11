export const BUSINESS_INFO = {
  banglaName: 'গাজী এন্টারপ্রাইজ',
  englishName: 'Gazi Enterprise',
  primaryTagline: 'আপনার মালামাল, আমাদের দায়িত্ব।',
  supportingTagline: 'নিরাপদ পরিবহন, সময়মতো ডেলিভারি।',
  phoneDisplay: '+8801718591863',
  phoneBangla: '+৮৮০১৭১৮৫৯১৮৬৩',
  phoneHref: 'tel:+8801718591863',
  whatsappDisplay: '01920784905',
  whatsappBangla: '০১৯২০৭৮৪৯০৫',
  whatsappDigits: '8801920784905',
  whatsappHref: 'https://wa.me/8801920784905',
} as const;

export const HERO_IMAGE =
  '/assets/aistudio/Speeding_Yellow-and-Blue_Cargo_Truck_5c416a27.png';

export interface VehicleCategory {
  id: string;
  name: string;
  shortLabel: string;
  image: string;
  imageAlt: string;
  highlights: string[];
  sampleFare: string;
  fareSubnote: string;
}

export const VEHICLES: VehicleCategory[] = [
  {
    id: 'small-pickup',
    name: 'ছোট পিকআপ',
    shortLabel: 'হালকা ও মাঝারি পরিবহন',
    image: '/src/assets/images/vehicle_small_pickup_1796927165884.jpg',
    imageAlt: 'ছোট ও মাঝারি মালামাল পরিবহনের জন্য ছোট পিকআপ গাড়ি',
    highlights: [
      'ছোট ও মাঝারি মালামাল পরিবহন।',
      'বাসা বদল ও ব্যক্তিগত মালামাল।',
    ],
    sampleFare: '৳১,৫০০ – ৳৩,০০০',
    fareSubnote: 'আনুমানিক ডেমো ভাড়া · দূরত্বভেদে পরিবর্তনশীল',
  },
  {
    id: 'medium-pickup',
    name: 'মাঝারি পিকআপ',
    shortLabel: 'ব্যবসায়িক ও গৃহস্থালি মালামাল',
    image: '/src/assets/images/vehicle_medium_pickup_1796927164823.jpg',
    imageAlt: 'ব্যবসায়িক পণ্য ও ফার্নিচার পরিবহনের জন্য মাঝারি পিকআপ',
    highlights: [
      'ব্যবসায়িক পণ্য।',
      'ফার্নিচার ও নির্মাণসামগ্রী।',
    ],
    sampleFare: '৳২,০০০ – ৳৪,০০০',
    fareSubnote: 'আনুমানিক ডেমো ভাড়া · দূরত্বভেদে পরিবর্তনশীল',
  },
  {
    id: 'large-pickup-covered-van',
    name: 'বড় পিকআপ / কাভার্ড ভ্যান',
    shortLabel: 'আবৃত ও সুরক্ষিত পরিবহন',
    image: '/src/assets/images/vehicle_covered_van_1796927166492.jpg',
    imageAlt: 'নিরাপদ ও আবৃত পরিবহনের জন্য বড় পিকআপ ও কাভার্ড ভ্যান',
    highlights: [
      'বেশি পরিমাণ মালামাল।',
      'নিরাপদ ও আবৃত পরিবহন।',
    ],
    sampleFare: '৳৩,০০০ – ৳৫,০০০',
    fareSubnote: 'আনুমানিক ডেমো ভাড়া · দূরত্বভেদে পরিবর্তনশীল',
  },
  {
    id: 'mini-truck',
    name: 'মিনি ট্রাক',
    shortLabel: 'বাণিজ্যিক ও ভারী পণ্য',
    image: '/src/assets/images/vehicle_mini_truck_1796927166891.jpg',
    imageAlt: 'ভারী ও বাণিজ্যিক পণ্য পরিবহনের জন্য মিনি ট্রাক',
    highlights: ['ভারী ও বাণিজ্যিক পণ্য পরিবহন।'],
    sampleFare: '৳৩,৫০০ – ৳৬,০০০',
    fareSubnote: 'আনুমানিক ডেমো ভাড়া · দূরত্বভেদে পরিবর্তনশীল',
  },
  {
    id: 'large-truck',
    name: 'বড় ট্রাক',
    shortLabel: 'দূরপাল্লা ও বড় চালান',
    image: '/src/assets/images/vehicle_heavy_truck_1796927166392.jpg',
    imageAlt: 'বড় চালান ও দূরপাল্লার পরিবহনের জন্য বড় ট্রাক',
    highlights: ['বড় চালান ও দূরপাল্লার পরিবহন।'],
    sampleFare: '৳৫,০০০ থেকে শুরু',
    fareSubnote: 'আনুমানিক ডেমো ভাড়া · রুট ও ওজনভেদে নির্ধারিত',
  },
];

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  iconName:
    | 'home'
    | 'building'
    | 'hammer'
    | 'bricks'
    | 'store'
    | 'package'
    | 'factory'
    | 'shieldCheck';
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'home-shifting',
    number: '০১',
    title: 'বাসা বদল ও ফার্নিচার পরিবহন',
    description: 'পরিবারের আসবাবপত্র, ইলেকট্রনিক্স ও গৃহস্থালি মালামাল যত্নসহকারে স্থানান্তর।',
    iconName: 'home',
  },
  {
    id: 'office-shifting',
    number: '০২',
    title: 'অফিস ও কর্পোরেট স্থানান্তর',
    description: 'অফিসের ডেস্ক, ফাইল কেবিনেট ও অফিস সরঞ্জাম সুশৃঙ্খলভাবে পৌঁছে দেওয়া।',
    iconName: 'building',
  },
  {
    id: 'construction-materials',
    number: '০৩',
    title: 'নির্মাণসামগ্রী পরিবহন',
    description: 'নির্মাণ সাইটের প্রয়োজনীয় সরঞ্জাম, পাইপ, টিন ও হার্ডওয়্যার সামগ্রী পরিবহন।',
    iconName: 'hammer',
  },
  {
    id: 'brick-sand-cement-rod',
    number: '০৪',
    title: 'ইট, বালু, সিমেন্ট ও রড পরিবহন',
    description: 'বসতবাড়ি বা প্রজেক্টের জন্য ইট, বালু, সিমেন্ট ও রড সাইটে পৌঁছে দেওয়ার ব্যবস্থা।',
    iconName: 'bricks',
  },
  {
    id: 'shop-business-goods',
    number: '০৫',
    title: 'দোকান ও ব্যবসায়িক পণ্য পরিবহন',
    description: 'নিয়মিত দোকান বা শোরুমের পণ্য সময়মতো সরবরাহ ও ডেলিভারি সহায়তা।',
    iconName: 'store',
  },
  {
    id: 'wholesale-retail',
    number: '০৬',
    title: 'পাইকারি ও খুচরা মালামাল পরিবহন',
    description: 'বাজার, গুদাম বা আড়ত থেকে দেশের বিভিন্ন প্রান্তে পাইকারি ও খুচরা পণ্য পরিবহন।',
    iconName: 'package',
  },
  {
    id: 'industrial-goods',
    number: '০৭',
    title: 'শিল্পকারখানার মালামাল পরিবহন',
    description: 'কারখানার কাঁচামাল, উৎপাদিত পণ্য ও মেশিনারিজ পরিবহনের উপযোগী গাড়ি।',
    iconName: 'factory',
  },
  {
    id: 'other-legal-goods',
    number: '০৮',
    title: 'অন্যান্য বৈধ পণ্য পরিবহন',
    description: 'দেশের প্রচলিত আইন অনুযায়ী যেকোনো বৈধ ব্যক্তিগত ও বাণিজ্যিক মালামাল পরিবহন।',
    iconName: 'shieldCheck',
  },
];

export interface WhyChooseItem {
  id: string;
  title: string;
  description: string;
}

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    id: 'own-fleet',
    title: 'নিজস্ব গাড়ির ব্যবস্থা',
    description: 'আমাদের নিজস্ব পিকআপ ও পরিবহন ব্যবস্থার মাধ্যমে সরাসরি সেবা গ্রহণের সুবিধা।',
  },
  {
    id: 'partner-fleet',
    title: 'প্রয়োজন অনুযায়ী ভাড়ায় অতিরিক্ত গাড়ি',
    description: 'চাহিদা বেশি থাকলে বা বিশেষ সাইজের গাড়ি লাগলে সহযোগী পরিবহন পার্টনারের মাধ্যমে গাড়ির ব্যবস্থা।',
  },
  {
    id: 'easy-booking',
    title: 'সহজ ফোন ও WhatsApp বুকিং',
    description: 'কোনো জটিল প্রক্রিয়া বা একাউন্ট ছাড়াই সরাসরি কল অথবা WhatsApp-এ দ্রুত যোগাযোগ।',
  },
  {
    id: 'personal-commercial',
    title: 'ব্যক্তিগত ও ব্যবসায়িক পরিবহন',
    description: 'ছোট বাসা বদল থেকে শুরু করে নিয়মিত ব্যবসায়িক মালামাল পরিবহন—দুই ক্ষেত্রেই সমান গুরুত্ব।',
  },
  {
    id: 'nationwide-routes',
    title: 'দেশের বিভিন্ন রুটে সার্ভিস',
    description: 'ঢাকা এবং দেশের অন্যান্য বিভাগ ও জেলার প্রধান রুটগুলোতে চাহিদা অনুযায়ী পরিবহন সেবা।',
  },
  {
    id: 'right-vehicle',
    title: 'গ্রাহকের প্রয়োজন অনুযায়ী গাড়ি নির্বাচন',
    description: 'মালামালের ধরন, ওজন ও পরিমাণ বুঝে সঠিক সাইজের পিকআপ বা ট্রাক বেছে নিতে সহায়তা।',
  },
];

export interface ProcessStep {
  stepNumber: string;
  title: string;
  description: string;
}

export const HOW_IT_WORKS_STEPS: ProcessStep[] = [
  {
    stepNumber: '০১',
    title: 'আপনার প্রয়োজন জানান।',
    description: 'কী ধরনের মালামাল, কোথা থেকে কোথায় যাবে এবং কবে প্রয়োজন তা আমাদের জানান।',
  },
  {
    stepNumber: '০২',
    title: 'গাড়ির ধরন ও রুট নির্বাচন করুন।',
    description: 'মালামালের পরিমাণ অনুযায়ী ছোট, মাঝারি, বড় পিকআপ, কাভার্ড ভ্যান বা ট্রাক বেছে নিন।',
  },
  {
    stepNumber: '০৩',
    title: 'ভাড়া ও গাড়ির ব্যবস্থা নিশ্চিত করুন।',
    description: 'আমাদের টিম রুট ও প্রাপ্যতা যাচাই করে আপনাকে সঠিক ভাড়া ও গাড়ির তথ্য জানিয়ে নিশ্চিত করবে।',
  },
  {
    stepNumber: '০৪',
    title: 'মালামাল পরিবহন সম্পন্ন করুন।',
    description: 'নির্ধারিত লোকেশন থেকে মালামাল লোড করে নিরাপদে গন্তব্যে পৌঁছে দেওয়ার কাজ সম্পন্ন হবে।',
  },
];

export interface DivisionLocation {
  id: string;
  name: string;
  regionLabel: string;
  x: number;
  y: number;
  isPrimaryHub?: boolean;
}

export const BANGLADESH_MAP_PATH =
  'M 104 8 L 140 43 L 153 40 L 169 72 L 179 69 L 182 80 L 193 78 L 201 97 L 209 83 L 219 83 L 226 95 L 248 91 L 231 70 L 218 66 L 224 45 L 252 59 L 266 119 L 285 127 L 293 141 L 315 148 L 325 144 L 356 162 L 358 146 L 370 137 L 361 118 L 374 111 L 393 117 L 401 150 L 411 159 L 409 168 L 420 169 L 408 199 L 409 219 L 420 240 L 407 302 L 416 326 L 442 322 L 472 340 L 520 349 L 542 360 L 585 351 L 632 356 L 675 346 L 721 345 L 763 361 L 791 351 L 799 362 L 821 351 L 894 346 L 927 368 L 951 371 L 982 405 L 983 419 L 967 424 L 930 412 L 940 457 L 927 509 L 911 506 L 913 529 L 905 539 L 871 540 L 873 547 L 863 552 L 860 597 L 853 598 L 845 577 L 837 581 L 825 575 L 827 598 L 811 593 L 806 578 L 800 584 L 801 608 L 791 614 L 745 607 L 743 636 L 728 635 L 724 653 L 713 659 L 718 675 L 712 694 L 697 698 L 697 705 L 708 709 L 707 716 L 698 715 L 698 725 L 725 773 L 744 857 L 756 857 L 749 829 L 752 816 L 760 812 L 772 829 L 786 878 L 800 887 L 828 876 L 845 857 L 829 809 L 847 785 L 867 778 L 874 766 L 870 710 L 891 727 L 909 707 L 922 713 L 925 725 L 931 710 L 941 714 L 938 730 L 963 810 L 963 820 L 955 822 L 963 858 L 959 887 L 976 900 L 994 959 L 1009 1062 L 1000 1073 L 1013 1126 L 1010 1199 L 1026 1260 L 1008 1272 L 999 1242 L 989 1250 L 975 1249 L 973 1236 L 962 1228 L 951 1242 L 941 1239 L 935 1256 L 924 1263 L 928 1287 L 918 1299 L 937 1322 L 938 1354 L 950 1372 L 958 1406 L 943 1397 L 918 1335 L 891 1304 L 889 1275 L 878 1248 L 867 1231 L 849 1223 L 855 1206 L 842 1169 L 844 1135 L 856 1121 L 850 1090 L 830 1049 L 825 1015 L 793 1012 L 790 1023 L 775 1028 L 757 1007 L 753 985 L 766 967 L 786 991 L 810 987 L 761 927 L 739 928 L 747 934 L 743 952 L 726 952 L 723 979 L 685 980 L 663 957 L 667 984 L 643 985 L 630 947 L 604 926 L 605 899 L 591 884 L 591 894 L 580 891 L 600 915 L 595 924 L 569 927 L 568 937 L 574 929 L 598 929 L 605 948 L 628 966 L 628 972 L 619 972 L 637 995 L 639 1009 L 628 1079 L 612 1103 L 589 1119 L 578 1108 L 584 1069 L 595 1047 L 589 1023 L 571 1066 L 562 1076 L 556 1074 L 550 1093 L 537 1104 L 549 1103 L 552 1113 L 552 1093 L 575 1079 L 572 1108 L 554 1118 L 555 1128 L 542 1140 L 541 1149 L 557 1152 L 557 1161 L 536 1159 L 542 1150 L 527 1135 L 522 1160 L 514 1154 L 513 1139 L 505 1156 L 490 1165 L 454 1153 L 452 1125 L 460 1122 L 446 1117 L 434 1122 L 419 1064 L 418 1091 L 405 1100 L 412 1103 L 419 1140 L 397 1155 L 391 1147 L 390 1154 L 368 1147 L 381 1168 L 356 1169 L 360 1182 L 344 1181 L 346 1171 L 338 1159 L 345 1146 L 344 1115 L 338 1116 L 339 1136 L 332 1136 L 326 1149 L 331 1166 L 318 1182 L 308 1182 L 301 1164 L 288 1156 L 290 1193 L 271 1198 L 266 1197 L 271 1179 L 265 1161 L 250 1162 L 259 1170 L 256 1181 L 246 1180 L 234 1166 L 233 1132 L 240 1131 L 241 1137 L 243 1125 L 249 1124 L 238 1098 L 238 1085 L 247 1077 L 240 1075 L 242 1066 L 224 1034 L 222 1014 L 229 1002 L 215 980 L 219 947 L 210 929 L 219 922 L 220 909 L 207 899 L 205 884 L 198 883 L 200 850 L 227 822 L 189 812 L 181 818 L 169 811 L 179 784 L 177 767 L 184 766 L 186 756 L 170 753 L 135 719 L 137 664 L 157 662 L 180 639 L 167 607 L 176 594 L 172 570 L 164 559 L 130 559 L 109 543 L 85 542 L 71 526 L 55 522 L 17 474 L 30 448 L 50 428 L 46 408 L 64 402 L 72 420 L 86 424 L 88 407 L 106 400 L 113 384 L 112 346 L 141 350 L 168 343 L 190 352 L 200 345 L 213 353 L 229 325 L 198 307 L 190 269 L 168 280 L 137 272 L 124 262 L 123 253 L 113 250 L 115 236 L 74 197 L 57 202 L 42 197 L 38 168 L 58 146 L 58 116 L 92 106 L 97 81 L 115 66 L 132 66 L 123 42 L 96 34 L 103 9 Z';

export const DIVISION_LOCATIONS: DivisionLocation[] = [
  {
    id: 'dhaka',
    name: 'ঢাকা',
    regionLabel: 'কেন্দ্রীয় পরিবহন সংযোগ',
    x: 520,
    y: 687,
    isPrimaryHub: true,
  },
  {
    id: 'mymensingh',
    name: 'ময়মনসিংহ',
    regionLabel: 'উত্তর-মধ্যাঞ্চল রুট',
    x: 505,
    y: 432,
  },
  {
    id: 'rangpur',
    name: 'রংপুর',
    regionLabel: 'উত্তরাঞ্চল মহাসড়ক রুট',
    x: 296,
    y: 207,
  },
  {
    id: 'rajshahi',
    name: 'রাজশাহী',
    regionLabel: 'পশ্চিমাঞ্চল রুট',
    x: 145,
    y: 533,
  },
  {
    id: 'sylhet',
    name: 'সিলেট',
    regionLabel: 'উত্তর-পূর্বাঞ্চল রুট',
    x: 843,
    y: 415,
  },
  {
    id: 'khulna',
    name: 'খুলনা',
    regionLabel: 'দক্ষিণ-পশ্চিমাঞ্চল রুট',
    x: 333,
    y: 911,
  },
  {
    id: 'barishal',
    name: 'বরিশাল',
    regionLabel: 'দক্ষিণাঞ্চল রুট',
    x: 515,
    y: 938,
  },
  {
    id: 'chattogram',
    name: 'চট্টগ্রাম',
    regionLabel: 'দক্ষিণ-পূর্বাঞ্চল মহাসড়ক রুট',
    x: 850,
    y: 1030,
  },
];

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS_INFO.whatsappDigits}?text=${encodeURIComponent(message)}`;
}
