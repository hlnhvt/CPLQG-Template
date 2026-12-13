/* Lưu sáng kiến chuyển đổi số theo tài khoản người gửi (bản mẫu: lưu trên trình duyệt).
   Sáng kiến chỉ ở mức gửi đi: không có quy trình xử lý, trạng thái; mỗi sáng kiến kèm thư cảm ơn của Cổng. */
const KEY = 'cds-initiatives';

const readAll = () => {
    try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch { return []; }
};
const pad = (n, l = 2) => String(n).padStart(l, '0');
const today = () => { const d = new Date(); return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`; };

export const thankYouLetter = (name) => `Kính gửi Ông/Bà ${name},

Cổng Pháp luật quốc gia trân trọng cảm ơn Ông/Bà đã dành thời gian, tâm huyết đóng góp sáng kiến cho công tác chuyển đổi số trong xây dựng và thi hành pháp luật. Mỗi sáng kiến của người dân, doanh nghiệp, cơ quan, tổ chức là nguồn tham khảo quý báu để công tác chuyển đổi số ngày càng thiết thực, hiệu quả.

Rất mong tiếp tục nhận được sự quan tâm, đồng hành của Ông/Bà.

Trân trọng.`;

export const listInitiatives = (owner) => readAll().filter((x) => x.owner === owner);

export const saveInitiative = (owner, name, data) => {
    const all = readAll();
    const d = new Date();
    const item = {
        id: `SK-${d.getFullYear()}-${pad(all.length + 1, 6)}`,
        owner,
        sender: name,
        date: today(),
        ...data,
        thanks: { from: 'Cổng Pháp luật quốc gia', date: today(), text: thankYouLetter(name) },
    };
    localStorage.setItem(KEY, JSON.stringify([item, ...all]));
    return item;
};
