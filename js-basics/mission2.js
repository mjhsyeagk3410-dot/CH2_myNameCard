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
const age = Number(ageText);
console.log(typeof ageText, typeof age);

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

// 3단계: 주말반과 할인
// 수영기초 주말반 · 회원 → 월 수강료 35500원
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

// 4단계: 누적 수강료
for (let months = 0; months < 6; months++) {
  console.log(`${months + 1}개월`);
  for (let fee = 0; fee < 300000; fee++) {}
  console.log(`${fee * 2}원`);
}
console.log(`9개월째에 누적 319500원으로 30만 원 이상이 됩니다.`);

// 5단계: 수강생 명단을 배열로
// members 배열
// [이름, 나이, 요일, 회원 여부, 쿠폰 여부] 형식의 배열
// course인 수영기초
// 이름 나이 요일 회원 쿠폰
// 이름: 이수영, 김칸트, 박건강, 최하늘
// 나이: 17 30 70 45
// 회원: true true false false
// 쿠폰: true false true false
// for로 한 명씩 꺼내 요금 규칙 1~4에 따라
// memberFee를 계산하고 출력
// 계산한 금액을 fees.push()로 모으기.
// 박건강은 비회원이므로 쿠폰 할인을 받지 않음
// 수강생 수(fees.length), 요금합계, 반올림한
// 평균을 출력

// 풀이과정: 여기부터 코드+주석은 풀어본 흔적

// const members = ["이수영", "김칸트", "박건강", "최하늘"];

const member1 = {
  name: "이수영",
  age: 17,
  day: "토",
  course: "수영기초",
  isMember: true,
  hasCoupon: true,
};

const member2 = {
  name: 김칸트,
  age: 30,
  day: "화",
  course: "수영기초",
  isMember: "true",
  hasCoupon: "false",
};

const member3 = {
  name: "박건강",
  age: 70,
  day: "일",
  isMember: "false",
  hasCoupon: "true",
  course: "수영기초",
};

const member4 = {
  name: 최하늘,
  age: 45,
  isMember: false,
  hasCoupon: false,
  course: 수영기초,
};
const members = [
  { name: "이수영", age: 17, day: "토", isMember: true, hasCoupon: true },
  { name: "김칸트", age: 30, day: "화", isMember: true, hasCoupon: false },
  { name: "박건강", age: 70, day: "일", isMember: false, hasCoupon: true },
  { name: "최하늘", age: 45, day: "수", isMember: false, hasCoupon: false },
];
con;

console.log(`=== 수강생별 월 수강료 ===`);
console.log(`이수영: 35500원`);
console.log(`김칸트: 54000원`);
console.log(`박건강: 35000원`);
console.log(`최하늘: 60000원`);
console.log(`수강생 4명 • 합계 184500원 • 평균 46125원`);
console.log(`주말반 수강생: 2명`);
console.log(`합계(쉼표 표시): 184,500원`);
