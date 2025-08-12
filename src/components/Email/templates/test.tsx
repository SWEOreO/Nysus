import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useState } from "react";

const flashcards = [
  ...shuffleArray([
    { question: "What does 'ryokou' (旅行) mean?", answer: "Trip / Travel" },
    {
      question:
        "What is 'Kyou wa nannichi desu ka?' (今日は何日ですか？) in English?",
      answer: "What is today's date?",
    },
    {
      question: "What does 'Onaka ga suita' (おなかがすいた) mean?",
      answer: "I'm hungry.",
    },
    {
      question: "Translate 'Hon o yomimasu' (本を読みます) into English.",
      answer: "I read a book.",
    },
    {
      question: "What does 'Ongaku o kikimasu' (音楽を聞きます) mean?",
      answer: "I listen to music.",
    },
    {
      question: "What does 'Terebi o mimasu' (テレビを見ます) mean?",
      answer: "I watch TV.",
    },
    {
      question: "What is 'Tegami o kakimasu' (手紙を書きます) in English?",
      answer: "I write a letter.",
    },
    {
      question: "What does 'Oyogu no ga suki desu' (泳ぐのが好きです) mean?",
      answer: "I like swimming.",
    },
    {
      question: "What does 'Doko ni ikimasu ka?' (どこに行きますか？) mean?",
      answer: "Where are you going?",
    },
    {
      question:
        "What does 'Dou yatte ikimasu ka?' (どうやって行きますか？) mean?",
      answer: "How do you get there?",
    },
    {
      question: "What does 'Dare to ikimasu ka?' (誰と行きますか？) mean?",
      answer: "Who are you going with?",
    },
    {
      question: "What does 'Ikura desu ka?' (いくらですか？) mean?",
      answer: "How much is it?",
    },
    {
      question: "How do you ask 'How much is this shirt?' in Japanese?",
      answer: "Kono shatsu wa ikura desu ka?",
    },
    {
      question:
        "What does 'Kaado de haraemasu ka?' (カードで払えますか？) mean?",
      answer: "Can I pay by card?",
    },
    {
      question: "What does 'Yasuku shite kudasai' (安くしてください) mean?",
      answer: "Please make it cheaper.",
    },
    {
      question: "What does 'Saizu wa arimasu ka?' (サイズはありますか？) mean?",
      answer: "Do you have this size?",
    },
    {
      question:
        "What does 'Otsuri wa arimasu ka?' (おつりはありますか？) mean?",
      answer: "Do you have change?",
    },
    {
      question: "What does 'Eki wa doko desu ka?' (駅はどこですか？) mean?",
      answer: "Where is the station?",
    },
    {
      question:
        "What does 'Migi ni magatte kudasai' (右に曲がってください) mean?",
      answer: "Please turn right.",
    },
    {
      question: "What does 'Hidari ni itte kudasai' (左に行ってください) mean?",
      answer: "Please go left.",
    },
    {
      question:
        "What does 'Massugu itte kudasai' (まっすぐ行ってください) mean?",
      answer: "Please go straight.",
    },
    {
      question:
        "What does 'Koko de tomatte kudasai' (ここで止まってください) mean?",
      answer: "Please stop here.",
    },
    {
      question: "What does 'Kyou wa atsui desu ne?' (今日は暑いですね) mean?",
      answer: "It's hot today, isn't it?",
    },
    {
      question:
        "What does 'Samui node kooto o kimasu' (寒いのでコートを着ます) mean?",
      answer: "Since it's cold, I will wear a coat.",
    },
    {
      question: "What does 'Ame ga futteimasu' (雨が降っています) mean?",
      answer: "It's raining.",
    },
    {
      question:
        "What does 'Yuki ga furu kamoshiremasen' (雪が降るかもしれません) mean?",
      answer: "It might snow.",
    },
    {
      question: "What does 'Kaze ga tsuyoi desu' (風が強いです) mean?",
      answer: "The wind is strong.",
    },
    {
      question: "What does 'Ki o tsukete!' (気をつけて！) mean?",
      answer: "Take care!",
    },
    {
      question: "What does 'Wakarimashita' (分かりました) mean?",
      answer: "I understand.",
    },
    {
      question: "What does 'Wakarimasen' (分かりません) mean?",
      answer: "I don't understand.",
    },
    {
      question:
        "What does 'Mou ichido onegai shimasu' (もう一度お願いします) mean?",
      answer: "Please say it again.",
    },
    {
      question: "十一時に起きました。",
      answer: 'Juuichiji ni okimashita. → "I woke up at 11 o\'clock."',
    },
    {
      question: "十二個のりんごを買いました。",
      answer: 'Juuniko no ringo o kaimashita. → "I bought 12 apples."',
    },
    {
      question: "十三人がパーティーに来ました。",
      answer:
        'Juusannin ga paatii ni kimashita. → "Thirteen people came to the party."',
    },
    {
      question: "十四日はバレンタインデーです。",
      answer:
        'Juu yokka wa barentain dee desu. → "The 14th is Valentine\'s Day."',
    },
    {
      question: "十五分待ってください。",
      answer: 'Juugofun matte kudasai. → "Please wait 15 minutes."',
    },
    {
      question: "十六歳の時、日本に行きました。",
      answer:
        'Juurokusai no toki, nihon ni ikimashita. → "When I was 16, I went to Japan."',
    },
    {
      question: "十七冊の本があります。",
      answer: 'Juunanasatsu no hon ga arimasu. → "I have 17 books."',
    },
    {
      question: "十八歳になりました。",
      answer: 'Juuhassai ni narimashita. → "I turned 18."',
    },
    {
      question: "十九ドルです。",
      answer: 'Juukyuu doru desu. → "It\'s 19 dollars."',
    },
    {
      question: "二十歳になりました。",
      answer: 'Hatachi ni narimashita. → "I turned 20."',
    },
    {
      question: "昨日、映画を見ました。",
      answer: 'Kinou, eiga o mimashita. → "Yesterday, I watched a movie."',
    },
    {
      question: "先週、友達と遊びました。",
      answer:
        'Senshuu, tomodachi to asobimashita. → "Last week, I hung out with friends."',
    },
    {
      question: "去年、日本に行きました。",
      answer: 'Kyonen, nihon ni ikimashita. → "Last year, I went to Japan."',
    },
    {
      question: "昔、東京に住んでいました。",
      answer:
        'Mukashi, Tokyo ni sundeimashita. → "A long time ago, I lived in Tokyo."',
    },
    {
      question: "三年前に大学を卒業しました。",
      answer:
        'San nen mae ni daigaku o sotsugyou shimashita. → "I graduated from university three years ago."',
    },
    {
      question: "数年前にこの映画を見ました。",
      answer:
        'Suunen mae ni kono eiga o mimashita. → "I saw this movie a few years ago."',
    },
    {
      question: "昨日はとても寒かったです。",
      answer: 'Kinou wa totemo samukatta desu. → "Yesterday was very cold."',
    },
    {
      question: "昨日の晩ご飯は美味しかったです。",
      answer:
        'Kinou no bangohan wa oishikatta desu. → "Last night\'s dinner was delicious."',
    },
    {
      question: "二週間前に新しい仕事を始めました。",
      answer:
        'Nishuukan mae ni atarashii shigoto o hajimemashita. → "I started a new job two weeks ago."',
    },
    {
      question: "昔、ピアノを習っていました。",
      answer: 'Mukashi, piano o naratteimashita. → "I used to learn piano."',
    },
    {
      question: "来週、旅行に行きます。",
      answer: 'Raishuu, ryokou ni ikimasu. → "Next week, I will go on a trip."',
    },
    {
      question: "明日、新しいレストランに行きます。",
      answer:
        'Ashita, atarashii resutoran ni ikimasu. → "Tomorrow, I will go to a new restaurant."',
    },
    {
      question: "今夜、パーティーがあります。",
      answer: 'Konya, paatii ga arimasu. → "Tonight, there is a party."',
    },
    {
      question: "来月、日本語の試験を受けます。",
      answer:
        'Raigetsu, nihongo no shiken o ukemasu. → "Next month, I will take a Japanese exam."',
    },
    {
      question: "来年、日本に引っ越します。",
      answer:
        'Rainen, nihon ni hikkoshimasu. → "Next year, I will move to Japan."',
    },
    {
      question: "夏に海に行きたいです。",
      answer:
        'Natsu ni umi ni ikitai desu. → "I want to go to the ocean in the summer."',
    },
    {
      question: "週末に友達と買い物に行きます。",
      answer:
        'Shuumatsu ni tomodachi to kaimono ni ikimasu. → "This weekend, I will go shopping with my friends."',
    },
    {
      question: "将来、日本で働きたいです。",
      answer:
        'Shourai, nihon de hatarakitai desu. → "In the future, I want to work in Japan."',
    },
    {
      question: "今度の土曜日、何をする予定ですか？",
      answer:
        'Kondo no doyoubi, nani o suru yotei desu ka? → "What are you planning to do this Saturday?"',
    },
    {
      question: "明日は雨が降るかもしれません。",
      answer:
        'Ashita wa ame ga furu kamoshiremasen. → "It might rain tomorrow."',
    },
    {
      question: "毎朝コーヒーを飲みます。",
      answer: 'Maiasa koohii o nomimasu. → "I drink coffee every morning."',
    },
    {
      question: "毎日、日本語を勉強しています。",
      answer:
        'Mainichi, nihongo o benkyou shiteimasu. → "I study Japanese every day."',
    },
    {
      question: "仕事の後でジムに行きます。",
      answer:
        'Shigoto no ato de jimu ni ikimasu. → "After work, I go to the gym."',
    },
    {
      question: "夜はテレビを見ます。",
      answer: 'Yoru wa terebi o mimasu. → "At night, I watch TV."',
    },
    {
      question: "毎晩、本を読みます。",
      answer: 'Maiban, hon o yomimasu. → "Every night, I read a book."',
    },
    {
      question: "週末は映画を見るのが好きです。",
      answer:
        'Shuumatsu wa eiga o miru no ga suki desu. → "I like watching movies on the weekend."',
    },
    {
      question: "朝ごはんを食べません。",
      answer: 'Asagohan o tabemasen. → "I don\'t eat breakfast."',
    },
    {
      question: "毎日、ニュースを見ます。",
      answer: 'Mainichi, nyuusu o mimasu. → "I watch the news every day."',
    },
    {
      question: "週に三回運動します。",
      answer:
        'Shuu ni sankai undou shimasu. → "I exercise three times a week."',
    },
    {
      question: "私は毎日八時間寝ます。",
      answer:
        'Watashi wa mainichi hachijikan nemasu. → "I sleep eight hours every day."',
    },
  ]),
];

function shuffleArray(array: any[]) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

export default function FlashcardApp() {
  const [index, setIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [score, setScore] = useState({ correct: 0, incorrect: 0 });

  const handleNext = (correct: boolean) => {
    setScore((prev) => ({
      ...prev,
      correct: correct ? prev.correct + 1 : prev.correct,
      incorrect: !correct ? prev.incorrect + 1 : prev.incorrect,
    }));
    setShowAnswer(false);
    setIndex((prev) => (prev + 1) % flashcards.length);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
      <h1 className="text-2xl font-bold mb-4">Japanese Flashcards</h1>
      <Card
        className="w-80 h-48 flex items-center justify-center cursor-pointer bg-white shadow-md"
        onClick={() => setShowAnswer(!showAnswer)}
      >
        <CardContent className="text-lg font-semibold text-center">
          {showAnswer ? flashcards[index].answer : flashcards[index].question}
        </CardContent>
      </Card>
      <div className="mt-4 flex space-x-4">
        <Button onClick={() => handleNext(true)} className="bg-green-500">
          Correct
        </Button>
        <Button onClick={() => handleNext(false)} className="bg-red-500">
          Incorrect
        </Button>
      </div>
      <p className="mt-4">
        Score: ✅ {score.correct} | ❌ {score.incorrect}
      </p>
    </div>
  );
}
