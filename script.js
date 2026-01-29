import { convertNumberToRoman } from "cr-numeral";

document.addEventListener("DOMContentLoaded", () => {
    const input = document.getElementById("numberInput");
    const btn = document.getElementById("convertBtn");
    const out = document.getElementById("result").querySelector("h1");

    btn.addEventListener("click", () => {
        const n = parseInt(input.value, 10);
        out.textContent = convertNumberToRoman(n);
    });
});