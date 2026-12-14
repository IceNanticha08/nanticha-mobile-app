/**
 * Lost & Found System - Smart Matching Engine (Simulation)
 * จำลองระบบเปรียบเทียบข้อมูลอัตโนมัติ (FR-02) เพื่อแนะนำรายการที่อาจตรงกัน
 */

const SmartMatcher = {
  /**
   * ค้นหารายการที่ตรงกันสำหรับ Item ที่ระบุ
   * @param {Object} targetItem - สิ่งของที่ต้องการหาคู่
   * @param {Array} allItems - รายการทั้งหมด
   * @returns {Array} รายการที่มีความสัมพันธ์ พร้อมเหตุผลที่ตรงกัน
   */
  findMatchesForItem(targetItem, allItems) {
    if (!targetItem) return [];

    // ของหายจับคู่กับพบของ / พบของจับคู่กับของหาย
    const targetOppositeType = targetItem.type === 'lost' ? 'found' : 'lost';

    const matches = [];

    allItems.forEach(candidate => {
      // ข้ามตัวเอง
      if (candidate.id === targetItem.id) return;
      // ต้องเป็นประเภทตรงข้ามกัน (หรือกรณีเปรียบเทียบหมวดเดียวกัน)
      if (candidate.type !== targetOppositeType) return;
      // ไม่แนะนำรายการที่ส่งคืนแล้ว
      if (candidate.status === 'ส่งคืนแล้ว') return;

      const reasons = [];
      let matchScore = 0;

      // 1. ตรวจสอบหมวดหมู่ (น้ำหนักสูงสุด)
      if (candidate.category === targetItem.category) {
        reasons.push("หมวดหมู่เดียวกัน");
        matchScore += 40;
      }

      // 2. ตรวจสอบสี
      if (candidate.color && targetItem.color) {
        const candidateColors = candidate.color.toLowerCase().split(/[/, ]+/);
        const targetColors = targetItem.color.toLowerCase().split(/[/, ]+/);
        const hasColorMatch = candidateColors.some(c => targetColors.includes(c));
        if (hasColorMatch) {
          reasons.push(`สีตรงกัน (${candidate.color})`);
          matchScore += 25;
        }
      }

      // 3. ตรวจสอบสถานที่
      if (candidate.location && targetItem.location) {
        if (candidate.location === targetItem.location) {
          reasons.push(`สถานที่ตรงกัน (${candidate.location})`);
          matchScore += 25;
        } else if (candidate.location.includes(targetItem.location) || targetItem.location.includes(candidate.location)) {
          reasons.push(`สถานที่ใกล้เคียง`);
          matchScore += 15;
        }
      }

      // 4. ตรวจสอบช่วงเวลา (ห่างกันไม่เกิน 3 วัน)
      if (candidate.date && targetItem.date) {
        const d1 = new Date(candidate.date);
        const d2 = new Date(targetItem.date);
        const diffDays = Math.abs((d1 - d2) / (1000 * 60 * 60 * 24));
        if (diffDays <= 3) {
          reasons.push(`ช่วงเวลาใกล้เคียงกัน`);
          matchScore += 10;
        }
      }

      // เกณฑ์ขั้นต่ำในการแนะนำ
      if (matchScore >= 35) {
        matches.push({
          ...candidate,
          matchScore,
          matchReasonText: "ตรงกัน: " + reasons.join(", ")
        });
      }
    });

    // เรียงตามคะแนนความใกล้เคียง
    return matches.sort((a, b) => b.matchScore - a.matchScore);
  },

  /**
   * รายการ Smart Match ทั่วไปสำหรับหน้าแรก (Screen 01)
   */
  getGeneralMatches(allItems) {
    return allItems.filter(item => item.isMatched);
  }
};
