const express = require('express');
const axios = require('axios');
const app = express();

const GOC_URL = "https://sunwinsaygex-vd0m.onrender.com/api/sun";

app.get('/api/vip', async (req, res) => {
    try {
        const response = await axios.get(GOC_URL, { timeout: 15000 });
        const d = response.data;
        
        // Dữ liệu đầu vào cho 50 CT mới
        const x1 = d.xuc_xac_1;
        const x2 = d.xuc_xac_2;
        const x3 = d.xuc_xac_3;
        const tong = x1 + x2 + x3;
        const max_x = Math.max(x1, x2, x3);
        const min_x = Math.min(x1, x2, x3);

        // --- HỆ THỐNG 50 CÔNG THỨC TOÁN TỔ HỢP MỚI ---
        let countTai = 0;
        for (let i = 1; i <= 50; i++) {
            let logic;
            if (i <= 10) {
                // CT 1-10: Dựa trên Tổng và bước nhảy i
                logic = (tong + (i * 3)) % 6;
            } else if (i <= 25) {
                // CT 11-25: Dựa trên Xúc xắc lớn nhất và nhỏ nhất
                logic = (max_x * i + min_x) % 7;
            } else if (i <= 40) {
                // CT 26-40: Dựa trên bình phương i và tổng
                logic = (Math.pow(i, 2) + tong) % 5;
            } else {
                // CT 41-50: Thuật toán dư thừa bậc cao
                logic = (tong * max_x - i) % 8;
            }

            // Quy luật quyết định Tài/Xỉu biến thiên theo i
            let ket_qua_ct = (i % 2 === 0) ? 
                ([0, 2, 4].includes(logic) ? "Tài" : "Xỉu") : 
                ([1, 3, 5].includes(logic) ? "Tài" : "Xỉu");

            if (ket_qua_ct === "Tài") countTai++;
        }

        const du_doan_final = countTai >= 25 ? "Tài" : "Xỉu";

        res.json({
            nguon: "#vanhaitool",
            data: {
                phien: d.phien,
                xuc_xac: `${x1}-${x2}-${x3}`,
                Tong: tong,
                phien_hien_tai: d.phien_hien_tai,
                du_doan: du_doan_final
            }
        });

    } catch (error) {
        res.status(500).json({ status: "ERROR" });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 API 50 CT Tổ Hợp đã chạy!`));
