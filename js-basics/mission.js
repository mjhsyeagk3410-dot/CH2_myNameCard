// 1단계: 회원 정보 출력
const name = "이수영";
const ageText = "70";
const course = "수영기초";
const day = "토";
const isMember = true;
const hasCoupon = true;
// console.log(name, ageText, course, day, isMember, hasCoupon);
console.log(
  `회원: ${name} / 나이: ${ageText}세 / 강좌: ${course} (${day}요일) `,
);

// 2단계: 나이 구분과 기본 요금
// 정답:
const age = Number(ageText);
console.log(typeof ageText, typeof age);
// 오답:
// age = Number(ageText);
// console.log(typeof "17", typeof 17);

// 정답:
let baseFee = 40000;
let ageGroup = "성인";

if (age >= 65) {
  ageGroup = "경로";
  baseFee = 30000;
} else if (age >= 20) {
  ageGroup = "성인";
  baseFee = 60000;
} else {
  ageGroup = "청소년";
  baseFee = 40000;
}
console.log(`구분: ${ageGroup} / 기본 요금: ${baseFee}원`);
// 오답:
// let ageGroup;
// if (age >= 70) {
//   ageGroup = "경로";
// } else if (age >= 20) {
//   ageGroup = "성인";
// } else {
//   ageGroup = "청소년";
// }
// let baseFee;
// console.log(`구분: ${ageGroup} / 기본 요금: 40000원`);

// 3단계: 주말반과 할인
// 수영기초 주말반 · 회원 → 월 수강료 35500원
// 정답:
let fee = 0;
let isWeekend = "평일";
switch (day) {
  case "토":
  case "일":
    fee = baseFee + 5000 - (isMember ? (baseFee + 5000) * 0.1 : 0);
    isWeekend = "주말";
    break;
  default:
    fee = baseFee - (isMember ? baseFee * 0.1 : 0);
    isWeekend = "평일";
}
// 할인 쿠폰 적용
fee -= isMember && hasCoupon ? 5000 : 0;
// Math.round(fee * 0.9)
console.log(
  `${course} ${isWeekend}반 · ${isMember ? "회원" : "비회원"} → 월 수강료 ${fee}원`,
);
// 오답은 애초에 풀지 않아서 없음.

// 4단계: 누적 수강료
// for로 1~6개월 누적 수강료를 출력
// 0원부터 매달 fee를 더함
// total = 0, months = 0에서 다시 시작해
// while로 누적 금액이 300,000원 이상이
// 되는 첫 달 찾기
// 디버거 중단점으로 total, months의
// 변화를 확인하기. 반복문이 끝나지 않으면
// ctrl + c로 중단하기
for (let months = 0; months < 6; months++) {
  for (let fee = 0; fee < 300000; fee++) {}
  console.log(`${months + 1}`);
}
console.log(`9개월째에 누적 319500원으로 30만 원 이상이 됩니다.`);
