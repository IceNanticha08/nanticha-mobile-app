/**
 * Lost & Found System - Form Validation Layer
 * จัดการตรวจสอบความถูกต้องของข้อมูล (Form Validation) ฝั่ง Frontend
 */

const FormValidator = {
  /**
   * แสดงข้อความ Error ใต้ Input
   */
  showError(inputElement, message) {
    if (!inputElement) return;
    inputElement.classList.add('is-invalid');
    inputElement.classList.remove('is-valid');
    
    // หาหรือสร้าง error feedback container
    let feedback = inputElement.parentElement.querySelector('.form-feedback');
    if (!feedback) {
      feedback = document.createElement('div');
      feedback.className = 'form-feedback text-danger';
      inputElement.parentElement.appendChild(feedback);
    }
    feedback.textContent = message;
    feedback.style.display = 'block';
  },

  /**
   * ล้างข้อความ Error
   */
  clearError(inputElement) {
    if (!inputElement) return;
    inputElement.classList.remove('is-invalid');
    inputElement.classList.add('is-valid');
    
    const feedback = inputElement.parentElement.querySelector('.form-feedback');
    if (feedback) {
      feedback.textContent = '';
      feedback.style.display = 'none';
    }
  },

  /**
   * ตรวจสอบ Step 1 ของแบบฟอร์มสร้างประกาศ
   */
  validateStep1(formData) {
    let isValid = true;
    const errors = {};

    // 1. ตรวจสอบประเภทประกาศ
    if (!formData.type) {
      isValid = false;
      errors.type = "กรุณาเลือกประเภทประกาศ (แจ้งของหาย หรือ แจ้งพบของ)";
    }

    // 2. ตรวจสอบชื่อสิ่งของ
    if (!formData.title || formData.title.trim().length < 3) {
      isValid = false;
      errors.title = "กรุณาระบุชื่อสิ่งของให้ชัดเจน (อย่างน้อย 3 ตัวอักษร)";
    }

    // 3. ตรวจสอบหมวดหมู่
    if (!formData.category || formData.category === "" || formData.category === "ทั้งหมด") {
      isValid = false;
      errors.category = "กรุณาเลือกหมวดหมู่สิ่งของ";
    }

    return { isValid, errors };
  },

  /**
   * ตรวจสอบ Step 2 ของแบบฟอร์มสร้างประกาศ
   */
  validateStep2(formData) {
    let isValid = true;
    const errors = {};

    // 1. ตรวจสอบสถานที่
    if (!formData.location || formData.location.trim().length < 2) {
      isValid = false;
      errors.location = "กรุณาระบุสถานที่ที่เกิดเหตุ / พบของ";
    }

    // 2. ตรวจสอบวันที่
    if (!formData.date) {
      isValid = false;
      errors.date = "กรุณาระบุวันที่โดยประมาณ";
    } else {
      // ตรวจสอบไม่ให้เลือกวันในอนาคตเกินจริง
      const selectedDate = new Date(formData.date);
      const today = new Date();
      today.setHours(23, 59, 59, 999);
      if (selectedDate > today) {
        isValid = false;
        errors.date = "วันที่ไม่สามารถเป็นวันในอนาคตได้";
      }
    }

    // 3. ตรวจสอบรายละเอียด
    if (!formData.description || formData.description.trim().length < 10) {
      isValid = false;
      errors.description = "กรุณากรอกรายละเอียดและลักษณะเด่น (อย่างน้อย 10 ตัวอักษร)";
    }

    return { isValid, errors };
  },

  /**
   * ตรวจสอบแบบฟอร์มยืนยันความเป็นเจ้าของ (Ownership Verification)
   */
  validateVerificationForm(formData) {
    let isValid = true;
    const errors = {};

    if (!formData.secretDetail || formData.secretDetail.trim().length < 10) {
      isValid = false;
      errors.secretDetail = "กรุณาระบุข้อมูลเฉพาะที่มีเพียงเจ้าของตัวจริงเท่านั้นที่ทราบ (อย่างน้อย 10 ตัวอักษร) เช่น รหัสเฉพาะ ชื่อในบัตร หรือของที่อยู่ด้านใน";
    }

    return { isValid, errors };
  },

  /**
   * ตรวจสอบแบบฟอร์มเข้าสู่ระบบ (Login / OTP)
   */
  validateLoginInput(identifier) {
    const trimmed = identifier ? identifier.trim() : "";
    if (!trimmed) {
      return { isValid: false, message: "กรุณากรอกเบอร์โทรศัพท์หรืออีเมล" };
    }

    // Regex สำหรับเบอร์โทรไทย 10 หลัก (เช่น 0812345678, 08x-xxx-xxxx)
    const phoneRegex = /^0[0-9]{9}$/;
    const cleanPhone = trimmed.replace(/[- ]/g, '');

    // Regex สำหรับอีเมล
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (phoneRegex.test(cleanPhone) || emailRegex.test(trimmed)) {
      return { isValid: true, cleanValue: phoneRegex.test(cleanPhone) ? cleanPhone : trimmed };
    } else {
      return { isValid: false, message: "กรุณากรอกเบอร์โทรศัพท์ 10 หลัก หรืออีเมลที่ถูกต้อง" };
    }
  },

  /**
   * ตรวจสอบรหัส OTP 5 หลัก
   */
  validateOtpCode(otpDigits) {
    const code = Array.isArray(otpDigits) ? otpDigits.join('') : (otpDigits || '');
    if (code.length === 5 && /^\d{5}$/.test(code)) {
      return { isValid: true, code };
    }
    return { isValid: false, message: "กรุณากรอกรหัส OTP 5 หลักให้ครบถ้วน" };
  }
};
