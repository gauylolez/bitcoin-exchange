const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();

// ✅ CORS 설정 (프론트 어디서 접속해도 허용)
app.use(cors({
  origin: "*"
}));

// JSON 데이터 받기
app.use(express.json());


// ✅ MongoDB 연결
mongoose.connect("mongodb://127.0.0.1:27017/exchangeDB", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("✅ MongoDB 연결 성공"))
.catch(err => console.log("❌ DB 연결 실패:", err));


// 기본 테스트 라우트
app.get("/", (req, res) => {
  res.send("🚀 거래소 서버 실행 중");
});


// 서버 실행
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🔥 서버 실행됨: ${PORT}`);
});
