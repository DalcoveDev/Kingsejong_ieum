const KO_EN: Record<string, string> = {
  안녕하세요: "Hello",
  "안녕하세요!": "Hello!",
  감사합니다: "Thank you",
  "감사합니다!": "Thank you!",
  "안녕히 계세요": "Goodbye (to someone staying)",
  네: "Yes",
  아니요: "No",
  괜찮아요: "It's okay",
  미안해요: "Sorry",
  "저는 학생이에요": "I am a student",
  "저는 한국어를 공부해요": "I study Korean",
  "한국어를 배우고 싶어요": "I want to learn Korean",
  "오늘 날씨가 좋아요": "The weather is nice today",
  "내일 봐요": "See you tomorrow",
  "이름이 뭐예요?": "What is your name?",
  "어디에서 왔어요?": "Where are you from?",
  "저는 르완다에서 왔어요": "I am from Rwanda",
  "만나서 반가워요": "Nice to meet you",
  "이번 주에 뭐 했어요?": "What did you do this week?",
  "시험을 봤어요": "I took an exam",
  "문이 닫혀 있었어요": "The door was closed",
  "어제 도서관에 갔는데 문이 닫혀 있었어요":
    "I went to the library yesterday, but it was closed",
  "한국 음식을 좋아해요": "I like Korean food",
  "김치를 먹어 봤어요": "I have tried kimchi",
  "다시 말해 주세요": "Please say that again",
  "천천히 말해 주세요": "Please speak slowly",
  "한국어로 어떻게 말해요?": "How do you say it in Korean?",
  "잘했어요": "Well done",
  "힘내세요": "Cheer up",
  "축하해요": "Congratulations",
  "주말에 뭐 해요?": "What do you do on weekends?",
  "저는 주말에 친구를 만나요": "I meet friends on weekends",
  "오늘 처음으로 한국어로 일기를 썼어요": "Today I wrote a diary in Korean for the first time",
  "짧지만 뿌듯해요": "It is short, but I am proud of it",
  "한국 드라마를 보면서 공부해요": "I study while watching Korean dramas",
  "자막 없이 보는 게 목표예요": "My goal is to watch without subtitles",
  "이번 주도 만나서 반가워요": "Nice to meet you again this week",
  "쓰기는 원래 어려워요": "Writing is difficult by nature",
  "듣기는 괜찮았는데 쓰기가 어려웠어요": "Listening was okay, but writing was difficult",
  "한국어 시험이었어요": "It was a Korean exam",
  "너무 어려웠지만 재미있었어요": "It was very difficult, but it was fun",
  "저는 이번 주에 시험을 봤어요": "I took an exam this week",
  "오늘 아침에 비가 왔어요": "It rained this morning",
  "우산을 가져왔어요": "I brought an umbrella",
  "저는 매일 한국어를 공부하고 있어요": "I am studying Korean every day",
  "하지만 말하기는 아직 어려워요": "But speaking is still difficult",
  "이번 주말에 시간이 있어요?": "Do you have time this weekend?",
  "같이 연습해요": "Let's practise together",
  "제가 잘 못했어요": "I made a mistake",
  "다음에 또 만나요": "See you again next time",
};

const EN_KO: Record<string, string> = Object.fromEntries(
  Object.entries(KO_EN).map(([ko, en]) => [en.toLowerCase(), ko]),
);

function normalise(text: string) {
  return text.trim().replace(/\s+/g, " ").replace(/[.!?]+$/u, "").trim();
}

export function translateKoToEn(text: string): string | null {
  const key = normalise(text);
  if (!key) return null;
  if (KO_EN[key]) return KO_EN[key];
  const withPunctuation = `${key}.`;
  if (KO_EN[withPunctuation]) return KO_EN[withPunctuation];
  return null;
}

export function translateEnToKo(text: string): string | null {
  const key = normalise(text).toLowerCase();
  return EN_KO[key] ?? null;
}

export function translateText(text: string): string | null {
  return translateKoToEn(text) ?? translateEnToKo(text);
}

export function isKorean(text: string) {
  return /[\u3131-\uD79D]/.test(text);
}
