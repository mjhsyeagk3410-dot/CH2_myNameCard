// 1단계: 회원 정보 출력
const name = "이수영";
const ageText = "17";
const course = "수영기초";
const day = "토";
const isMember = true;
const hasCoupon = true;

console.log(
  `회원: ${name} / 나이: ${ageText}세 / 강좌: ${course} (${day}요일) `,
);

// 2단계: 나이 구분과 기본 요금
age = Number(ageText);
console.log(typeof "17", typeof 17);

let ageGroup;
if (age >= 70) {
  ageGroup = "경로";
} else if (age >= 20) {
  ageGroup = "성인";
} else {
  ageGroup = "청소년";
}

let baseFee;

console.log(`구분: ${ageGroup} / 기본 요금: 40000원`);

// 3단계: 주말반과 할인

// 4단계: 누적 수강료

// 5단계: 수강생 명단을 배열로
