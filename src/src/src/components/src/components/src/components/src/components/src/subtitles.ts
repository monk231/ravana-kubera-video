export interface CaptionItem {
  startFrame: number;
  endFrame: number;
  text: string;
  highlight?: string;
}

export const HINDI_CAPTIONS: CaptionItem[] = [
  {
    startFrame: 0,
    endFrame: 215,
    text: "रावण से पहले सोने की लंका पर किसका शासन था?",
    highlight: "सोने की लंका",
  },
  {
    startFrame: 216,
    endFrame: 473,
    text: "रावण के सौतेले भाई कुबेर लंका के राजा थे और पुष्पक विमान के स्वामी थे।",
    highlight: "कुबेर",
  },
  {
    startFrame: 474,
    endFrame: 734,
    text: "ब्रह्मा जी के वरदान के बाद रावण ने कुबेर से लंका छीनने की ठानी।",
    highlight: "रावण",
  },
  {
    startFrame: 735,
    endFrame: 1025,
    text: "कुबेर ने दूत भेजकर चेतावनी दी, पर रावण ने उसका वध कर दिया।",
    highlight: "चेतावनी",
  },
  {
    startFrame: 1026,
    endFrame: 1229,
    text: "अंततः कुबेर को अपनी प्रिय लंका छोड़कर जाना पड़ा।",
    highlight: "लंका छोड़कर",
  },
  {
    startFrame: 1230,
    endFrame: 1505,
    text: "रावण ने बलपूर्वक दिव्य पुष्पक विमान पर अधिकार कर लिया।",
    highlight: "पुष्पक विमान",
  },
  {
    startFrame: 1506,
    endFrame: 1694,
    text: "बाद में इसी विमान से प्रभु श्रीराम अयोध्या लौटे।",
    highlight: "प्रभु श्रीराम",
  },
];
