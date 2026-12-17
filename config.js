// ============================================================
//  config.js — 套圖工具模板設定（由管理者工具產生）
// ============================================================

const TEMPLATES = {

  A: {
    label: "2026聖誕A",
    file: "templates/template_a.jpg",

    photo: {
      x: 0.799,
      y: 0.778,
      width: 0.1768,
      height: 0.2066,
      fit: "contain",
    },

    name: {
      x: 0.5218,
      y: 0.8444,
      size: 0.04,
      weight: "700",
      color: "#000000",
      strokeColor: "#FFFFFF",
      strokeWidth: 0.0058,
      glow: false,
      align: "left",
      letterSpacing: 0.003,
      maxWidth: 0.2692,
      width: 0.2307,
      height: 0.0735,
    },

    phone: {
      x: 0.4755,
      y: 0.9118,
      size: 0.04,
      weight: "700",
      color: "#000000",
      strokeColor: "#FFFFFF",
      strokeWidth: 0.0058,
      glow: false,
      align: "left",
      letterSpacing: 0.006,
      width: 0.3186,
      height: 0.0728,
    },

    brand: {
      x: 0.0867,
      y: 0.8494,
      width: 0.3058,
      height: 0.0851,
    },

    branch: {
      x: 0.0993,
      y: 0.9367,
      size: 0.04,
      weight: "700",
      color: "#000000",
      strokeColor: "#FFFFFF",
      strokeWidth: 0.002,
      glow: false,
      align: "center",
      letterSpacing: 0.006,
      width: 0.5149,
      height: 0.0887,
    },

  },

  B: {
    label: "2026聖誕B",
    file: "templates/template_b.jpg",

    photo: {
      x: 0.4625,
      y: 0.0915,
      width: 0.4851,
      height: 0.6673,
      fit: "contain",
    },

    name: {
      x: 0.5602,
      y: 0.7577,
      size: 0.07,
      weight: "700",
      color: "#000000",
      strokeColor: "#FFFFFF",
      strokeWidth: 0.0058,
      glow: false,
      align: "left",
      letterSpacing: 0.04,
      maxWidth: 0.2692,
      width: 0.3439,
      height: 0.1281,
    },

    phone: {
      x: 0.4554,
      y: 0.832,
      size: 0.06,
      weight: "700",
      color: "#000000",
      strokeColor: "#FFFFFF",
      strokeWidth: 0.0058,
      glow: false,
      align: "left",
      letterSpacing: 0.005,
      width: 0.5521,
      height: 0.1235,
    },

    brand: {
      x: 0,
      y: 0.8594,
      width: 0.4242,
      height: 0.1206,
    },

    branch: {
      x: 0.6909,
      y: 0.925,
      size: 0.06,
      weight: "700",
      color: "#000000",
      strokeColor: "#FFFFFF",
      strokeWidth: 0.002,
      glow: false,
      align: "center",
      letterSpacing: 0.006,
      width: 0.5149,
      height: 0.0887,
    },

  },

  C: {
    label: "永慶2027",
    file: "templates/template_c.jpg",

    photo: {
      x: 0.5427,
      y: 0.0531,
      width: 0.4315,
      height: 0.6215,
      fit: "contain",
    },

    name: {
      x: 0.7405,
      y: 0.7027,
      size: 0.06,
      weight: "700",
      color: "#1A3A6B",
      strokeColor: "#FFFFFF",
      strokeWidth: 0.003,
      glow: false,
      align: "center",
      letterSpacing: 0.0192,
      maxWidth: 0.2692,
      width: 0.3654,
      height: 0.081,
    },

    phone: {
      x: 0.4871,
      y: 0.8002,
      size: 0.08,
      weight: "700",
      color: "#1A3A6B",
      strokeColor: "#FFFFFF",
      strokeWidth: 0.003,
      glow: false,
      align: "center",
      letterSpacing: 0.02,
      width: 0.8104,
      height: 0.101,
    },

    brand: null,

    branch: {
      x: 0.6944,
      y: 0.926,
      size: 0.06,
      weight: "700",
      color: "#1A3A6B",
      strokeColor: "#FFFFFF",
      strokeWidth: 0.003,
      glow: false,
      align: "center",
      letterSpacing: 0,
      width: 0.5332,
      height: 0.1052,
    },

  },

  D: {
    label: "永義2027",
    file: "templates/template_d.jpg",

    photo: {
      x: 0.4957,
      y: 0.0765,
      width: 0.4618,
      height: 0.6581,
      fit: "contain",
    },

    name: {
      x: 0.7054,
      y: 0.7245,
      size: 0.05,
      weight: "700",
      color: "#1A3A6B",
      strokeColor: "#FFFFFF",
      strokeWidth: 0.0058,
      glow: false,
      align: "center",
      letterSpacing: 0.0192,
      maxWidth: 0.2692,
      width: 0.2771,
      height: 0.0609,
    },

    phone: {
      x: 0.5122,
      y: 0.817,
      size: 0.08,
      weight: "700",
      color: "#1A3A6B",
      strokeColor: "#FFFFFF",
      strokeWidth: 0.0058,
      glow: false,
      align: "center",
      letterSpacing: 0.03,
      width: 0.8136,
      height: 0.096,
    },

    brand: null,

    branch: {
      x: 0.6443,
      y: 0.9277,
      size: 0.05,
      weight: "700",
      color: "#1A3A6B",
      strokeColor: "#FFFFFF",
      strokeWidth: 0.0058,
      glow: false,
      align: "center",
      letterSpacing: 0.01,
      width: 0.4298,
      height: 0.0952,
    },

  },

};

const API_URL = "https://script.google.com/macros/s/AKfycbw-yw0sqW_PHb0AAEBGDEE1rB5kxxIVSLETWjjLVKnLmn0OZQ-zPn6y6-kBXHVtQvuf/exec";
const FONT_FAMILY = "Jf Open粉圓";

// 品牌 Logo 對照表
const BRAND_LOGOS = {
  "永慶不動產": "https://lh3.googleusercontent.com/d/1LcuW_637pHoTXDPW23Rk7UYZSjunWlA0",
  "永義房屋": "https://lh3.googleusercontent.com/d/1EFqWLqVE69s1yANFGcWauNjkCGtiI5Vc"
};
