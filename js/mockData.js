/**
 * Lost & Found System - Mock Data Layer
 * ข้อมูลจำลองสำหรับทดสอบระบบฝั่ง Frontend (ยังไม่มี Database จริง)
 */

const MOCK_CATEGORIES = [
  "ทั้งหมด",
  "อิเล็กทรอนิกส์",
  "กระเป๋า / กระเป๋าสตางค์",
  "กุญแจ / คีย์การ์ด",
  "เอกสาร / บัตรประจำตัว",
  "เครื่องประดับ / แว่นตา",
  "อุปกรณ์การเรียน / หนังสือ",
  "ของใช้อื่นๆ"
];

const MOCK_LOCATIONS = [
  "ทั้งหมด",
  "โรงอาหารกลาง",
  "ห้องสมุดกลาง ชั้น 2",
  "อาคาร 1 (ตึกอำนวยการ)",
  "อาคาร 2 (ตึกเรียนรวม A)",
  "อาคาร 3 (คณะวิทยาศาสตร์)",
  "อาคาร 7 (ห้องปฏิบัติการคอมพิวเตอร์)",
  "สนามกีฬา / โรงยิม",
  "ลานจอดรถหน้าอาคาร"
];

const MOCK_ITEMS = [
  {
    id: "ITEM-001",
    type: "found", // "found" (พบของ) or "lost" (ของหาย)
    typeText: "พบของ",
    title: "กระเป๋าสตางค์หนังสีดำ Guy Laroche",
    category: "กระเป๋า / กระเป๋าสตางค์",
    color: "ดำ",
    location: "โรงอาหารกลาง",
    specificLocation: "โต๊ะแถวกลาง ใกล้ตู้กดน้ำ",
    date: "2026-11-15",
    time: "12:30",
    status: "พบแล้ว", // "กำลังตามหา", "พบแล้ว", "ส่งคืนแล้ว"
    statusClass: "status-found",
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=600&auto=format&fit=crop&q=80",
    description: "พบกระเป๋าสตางค์หนังแท้สีดำ ด้านในมีบัตรนักศึกษาและเงินสดบางส่วน (ปกปิดข้อมูลบัตรเพื่อความปลอดภัย โปรดติดต่อยืนยันตัวตนก่อนรับของ)",
    reporterName: "สมชาย สุขเกษม (ผู้พบ)",
    reporterContactMasked: "089-***-8899",
    createdAt: "2026-11-15 13:00",
    matchReason: "ตรงกัน: หมวดหมู่กระเป๋า, สีดำ, สถานที่โรงอาหาร",
    isMatched: true
  },
  {
    id: "ITEM-002",
    type: "lost",
    typeText: "ของหาย",
    title: "หูฟังบลูทูธ AirPods Pro 2 พร้อมเคสลายหมี",
    category: "อิเล็กทรอนิกส์",
    color: "ขาว / น้ำตาล",
    location: "ห้องสมุดกลาง ชั้น 2",
    specificLocation: "โต๊ะอ่านหนังสือเดี่ยว โซนริมหน้าต่าง",
    date: "2026-11-16",
    time: "10:15",
    status: "กำลังตามหา",
    statusClass: "status-lost",
    image: "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=600&auto=format&fit=crop&q=80",
    description: "ลืมไว้เมื่อช่วงเช้า เคสซิลิโคนสีน้ำตาลมีหูหมี ด้านหลังมีรอยขูดเล็กน้อย มีไฟล์เสียงสัมภาษณ์งานวิจัยสำคัญมากครับ",
    reporterName: "ณัฐพล สุขใจ (ผู้ตามหา)",
    reporterContactMasked: "081-***-4567",
    createdAt: "2026-11-16 11:00",
    matchReason: "ตรงกัน: หมวดหมู่อุปกรณ์อิเล็กทรอนิกส์, วันที่ตรงกัน",
    isMatched: true
  },
  {
    id: "ITEM-003",
    type: "found",
    typeText: "พบของ",
    title: "กุญแจรถยนต์ Honda พร้อมพวงกุญแจตุ๊กตาหมา",
    category: "กุญแจ / คีย์การ์ด",
    color: "เงิน / ดำ",
    location: "ลานจอดรถหน้าอาคาร",
    specificLocation: "ข้างเสาไฟช่องจอด 12 หน้าอาคาร 7",
    date: "2026-11-14",
    time: "17:45",
    status: "พบแล้ว",
    statusClass: "status-found",
    image: "https://images.unsplash.com/photo-1582139329536-e7284fece509?w=600&auto=format&fit=crop&q=80",
    description: "พบกุญแจรีโมทสมาร์ทคีย์ตกอยู่ นำส่งฝากไว้ที่ป้อม รปภ. กลาง เจ้าของนำหลักฐานเล่มทะเบียนหรือสำเนาบัตรมารับได้เลยครับ",
    reporterName: "รปภ. ประจำจุดอาคาร 7",
    reporterContactMasked: "02-***-9900",
    createdAt: "2026-11-14 18:10",
    matchReason: "ตรงกัน: หมวดหมู่กุญแจ / คีย์การ์ด",
    isMatched: false
  },
  {
    id: "ITEM-004",
    type: "lost",
    typeText: "ของหาย",
    title: "กระเป๋าเป้สะพายหลังสีเทา Anello",
    category: "กระเป๋า / กระเป๋าสตางค์",
    color: "เทา",
    location: "อาคาร 2 (ตึกเรียนรวม A)",
    specificLocation: "ห้องบรรยาย 204 แถวหน้าสุด",
    date: "2026-11-13",
    time: "15:00",
    status: "ส่งคืนแล้ว",
    statusClass: "status-returned",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&auto=format&fit=crop&q=80",
    description: "กระเป๋าเป้ผ้าแคนวาสสีเทา ด้านในมีชีทสรุปวิชาสถิติและกระบอกน้ำสีฟ้า (เจ้าของได้รับคืนเรียบร้อยแล้ว)",
    reporterName: "กมลวรรณ รุ่งเรือง",
    reporterContactMasked: "092-***-1122",
    createdAt: "2026-11-13 16:30",
    matchReason: "",
    isMatched: false
  },
  {
    id: "ITEM-005",
    type: "found",
    typeText: "พบของ",
    title: "ไอแพด iPad Air 5 สี Space Grey",
    category: "อิเล็กทรอนิกส์",
    color: "เทา / เขียว",
    location: "อาคาร 7 (ห้องปฏิบัติการคอมพิวเตอร์)",
    specificLocation: "ห้องแล็บ 702 เครื่องคอมพิวเตอร์ที่ 18",
    date: "2026-11-16",
    time: "11:30",
    status: "พบแล้ว",
    statusClass: "status-found",
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600&auto=format&fit=crop&q=80",
    description: "ใส่เคสฝาพับแม่เหล็กสีเขียวมอส ปากกา Apple Pencil ติดอยู่ด้านบน ติดล็อก Passcode กรุณายืนยันหน้าจอปลดล็อกเพื่อรับเครื่องคืน",
    reporterName: "เจ้าหน้าที่ห้องแล็บคอมพิวเตอร์",
    reporterContactMasked: "02-***-7711",
    createdAt: "2026-11-16 12:00",
    matchReason: "ตรงกัน: หมวดหมู่อุปกรณ์ไอที, อาคาร 7",
    isMatched: true
  },
  {
    id: "ITEM-006",
    type: "lost",
    typeText: "ของหาย",
    title: "บัตรประจำตัวประชาชน และใบอนุญาตขับรถ",
    category: "เอกสาร / บัตรประจำตัว",
    color: "ฟ้า / ขาว",
    location: "สนามกีฬา / โรงยิม",
    specificLocation: "อัฒจันทร์คอร์ทแบดมินตัน 3",
    date: "2026-11-15",
    time: "18:00",
    status: "กำลังตามหา",
    statusClass: "status-lost",
    image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=600&auto=format&fit=crop&q=80",
    description: "บัตรทั้งสองใบใส่ในซองพลาสติกใสแข็ง ทำตกช่วงพักแข่งขันแบดมินตัน ใครพบเจอโปรดส่งคืน มีความจำเป็นต้องใช้เดินทาง",
    reporterName: "วิศรุต สว่างวงศ์",
    reporterContactMasked: "085-***-3344",
    createdAt: "2026-11-15 19:20",
    matchReason: "ตรงกัน: หมวดหมู่เอกสาร / บัตรประจำตัว",
    isMatched: false
  }
];

const MOCK_CHAT_MESSAGES = [
  {
    id: "msg-1",
    sender: "owner",
    senderName: "ฉัน (ผู้ทำของหาย)",
    text: "สวัสดีครับคุณสมชาย ใช่กระเป๋าสตางค์หนัง Guy Laroche สีดำที่มีช่องเหรียญซิปตรงกลางไหมครับ?",
    time: "13:05 น.",
    isMe: true
  },
  {
    id: "msg-2",
    sender: "finder",
    senderName: "สมชาย สุขเกษม (ผู้พบ)",
    text: "สวัสดีครับ ใช่ครับ! มีช่องซิปและลักษณะภายนอกตรงตามที่คุณแจ้งเลยครับ ผมเก็บได้ที่โรงอาหารกลางช่วงเที่ยง",
    time: "13:08 น.",
    isMe: false
  },
  {
    id: "msg-3",
    sender: "finder",
    senderName: "สมชาย สุขเกษม (ผู้พบ)",
    text: "เพื่อความปลอดภัยและความถูกต้อง รบกวนคุณกดปุ่ม 'ยืนยันความเป็นเจ้าของ' เพื่อระบุชื่อบนบัตรนักศึกษาที่อยู่ด้านใน หรือแนบภาพหลักฐานยืนยันตัวตนนะครับ",
    time: "13:09 น.",
    isMe: false
  },
  {
    id: "msg-4",
    sender: "owner",
    senderName: "ฉัน (ผู้ทำของหาย)",
    text: "ได้เลยครับ! เดี๋ยวผมส่งข้อมูลยืนยันความเป็นเจ้าของผ่านระบบเดี๋ยวนี้ครับ ขอบคุณมากๆ เลยครับที่ช่วยเก็บไว้ให้",
    time: "13:10 น.",
    isMe: true
  }
];

const MOCK_NOTIFICATIONS = [
  {
    id: "notif-1",
    title: "พบรายการที่อาจตรงกับของคุณ! (Smart Match)",
    desc: 'ระบบพบประกาศแจ้งพบ "กระเป๋าสตางค์หนังสีดำ" ณ โรงอาหารกลาง ที่มีข้อมูลใกล้เคียงกับของที่คุณตามหา',
    time: "5 นาทีที่แล้ว",
    type: "match",
    typeIcon: "🎯",
    itemId: "ITEM-001",
    unread: true
  },
  {
    id: "notif-2",
    title: "มีข้อความใหม่จากผู้พบของ",
    desc: 'สมชาย สุขเกษม: "เพื่อความปลอดภัยและความถูกต้อง รบกวนคุณกดปุ่มยืนยันความเป็นเจ้าของ..."',
    time: "15 นาทีที่แล้ว",
    type: "chat",
    typeIcon: "💬",
    itemId: "ITEM-001",
    unread: true
  },
  {
    id: "notif-3",
    title: "สถานะประกาศเปลี่ยนแปลง",
    desc: 'รายการ "กระเป๋าเป้สะพายหลังสีเทา Anello" ได้รับการอัปเดตสถานะเป็น "ส่งคืนแล้ว"',
    time: "2 วันที่แล้ว",
    type: "status",
    typeIcon: "✅",
    itemId: "ITEM-004",
    unread: false
  }
];

const MOCK_USER = {
  id: "USR-88219",
  name: "นันท์ทิชา พรหมมา",
  roleText: "สมาชิกทั่วไป (นักศึกษา)",
  phoneMasked: "081-***-4567",
  emailMasked: "nanticha.p@university.ac.th",
  avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80",
  verified: true,
  myPostIds: ["ITEM-002", "ITEM-004"]
};
