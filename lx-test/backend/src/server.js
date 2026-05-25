import express from "express";
import cors from "cors";
import multer from "multer";
import { reports, structure } from "./mock-data.js";

const app = express();
const port = process.env.PORT || 3000;
const upload = multer({ dest: process.env.UPLOAD_DIR || "uploads" });

app.use(cors());
app.use(express.json({ limit: "10mb" }));

app.get("/api/health", (req, res) => {
  res.json({ ok: true, service: "doc-insight-engineering-api" });
});

app.get("/api/reports", (req, res) => {
  res.json({ reports });
});

app.post("/api/upload", upload.single("file"), (req, res) => {
  res.json({
    doc_id: "doc-uploaded",
    status: "processing",
    file: req.file ? req.file.originalname : null,
    message: "上传成功，已进入 Mock 解析流程"
  });
});

app.get("/api/parse_status/:docId", (req, res) => {
  res.json({
    doc_id: req.params.docId,
    status: "completed",
    progress: 100,
    stage: "图谱构建完成"
  });
});

app.get("/api/doc/:docId/structure", (req, res) => {
  res.json(structure);
});

app.get("/api/doc/:docId/composition", (req, res) => {
  res.json({ hierarchy: structure.hierarchy });
});

app.get("/api/doc/:docId/impact", (req, res) => {
  res.json({ relations: structure.relations.filter((item) => item.type === "impact") });
});

app.post("/api/doc/:docId/qa", (req, res) => {
  const question = req.body?.question || "";
  res.json({
    answer: `已收到问题：“${question}”。Mock 回答：循环水泵故障可能导致冷却中断、温度升高、报警装置启动和紧急停机。`,
    citations: ["3号机组故障分析报告 第5.2节", "表P-101"],
    reasoning: ["定位设备", "检索构成图", "检索影响图", "生成答案"]
  });
});

app.post("/api/doc/:docId/update", (req, res) => {
  res.json({
    ok: true,
    doc_id: req.params.docId,
    savedAt: new Date().toISOString()
  });
});

app.listen(port, () => {
  console.log(`DocInsight API listening on http://localhost:${port}`);
});
