import type { ScrapbookConfig } from './types';
export type {
  LoveReason,
  PhotoFrame,
  ScrapbookConfig,
  SongTrack,
  StorySection,
  SurpriseCategory,
  SurpriseItem,
} from './types';

/**
 * ============================================================================
 * PERMANENT PERSONAL CONTENT CONFIGURATION (BUNDLED IN PRODUCTION BUILD)
 * ----------------------------------------------------------------------------
 * All personal writing, memories, photographs, songs, and surprises for
 * Kartik Hulmukh ("A Little Piece of My Heart" from his Cherry Pie).
 * ============================================================================
 */
export const SCRAPBOOK_DATA: ScrapbookConfig = {
  boyfriendName: 'Kartik Hulmukh',
  duration: {
    years: 1,
    months: 8,
    days: 6,
  },
  page1: {
    title: 'You have received a little letter...',
    subtitle: 'Someone has something to tell you. Would you like to open it?',
    noResponses: [
      "Waittt, you haven't even opened it! 🥺",
      'Are you really sure? Your Cherry Pie made this just for you...',
      'Pretty please? Just one tiny peek inside? 🍒',
    ],
  },
  page2: {
    greeting: 'Hey, my favourite human...',
    headline: 'Your Cherry Pie is sorry... 🥺',
    message: 'I made a little something for you. Every little bit of it comes from my heart.',
    ctaLabel: 'Open my heart ♡',
  },
  page3: {
    heading: 'A little story about us...',
    sections: [
      {
        id: 'began',
        title: 'How our story began',
        stampLabel: 'CHAPTER I',
        content:
          "It was an unexpected beginning, ngl. I cannot believe that I hated you on the first day of college. Both of us came from completely different worlds, you with your whole gang, and me, a loner. But idk when that hate turned into a stupid crush, or when I found out that you liked me too. My heart literally jumped out of my mouth. Sometimes, I really feel like our love story belongs in a fictional romance book.",
      },
      {
        id: 'journey',
        title: 'Our journey together',
        stampLabel: '1Y 8M 6D',
        content:
          "We've had so many ups and downs, and we're still here together. Nothing makes me happier. I cherish every moment we've shared, even the ugly ones, because they've made our relationship much stronger. I hope we get a lifetime to spend with each other.",
      },
      {
        id: 'moments',
        title: 'Our favourite little moments',
        stampLabel: 'KEEPSAKE',
        content:
          "The truth is, there isn't just one favourite moment; there are so many.\n\nAt Marine Drive, completely soaked from the rain, still eating cold and wet pizza and laughing like crazy.\n\nUs dancing in my room to random songs.\n\nThose late-night video calls when we used to fall asleep in each other's presence, with each other on the screen. I still miss those.\n\nThere are so many more.",
      },
      {
        id: 'special',
        title: 'Things that make us special',
        stampLabel: 'ALWAYS',
        content:
          "I think what makes us special is how two people who are so different can fit together so beautifully. You're my serious one, and I'm your carefree, sometimes overly clingy girl. Somehow, you always find a way to meet me halfway, even trying to be a little less serious just to match my silly little world.",
      },
    ],
  },
  page4: {
    heading: 'A letter to you...',
    salutation: 'My dearest,',
    letterContent:
      "I know a sorry cannot undo the harsh words that I said. I know this stupid little website will also not make up for what I did. But I am really sorry from the bottom of my heart, bal. I am really, really sorry. You are special. You are perfect. And you are Kartik Hulmukh. And I love you.\n\nKartik bal, I will not say take me back. I know je mi bolle ae techya nantar I have no right to say such things. But I still hope you'll take me back. I promise to never ever say such harsh words in any situation.\n\nI will earn your forgiveness. I will never ask you to forgive me if you don't want to. Anger is the worst thing. It can make or break relationships. If we get back together, we will never talk when we are angry. We will give each other space.\n\nI know I cannot expect you to believe everything I say just because I'm promising it today. I know I'll have to show you through my actions that I mean every single word. I want to become better at handling my anger, my emotions, and situations where things don't go the way I want. You deserve to feel safe and loved even when we disagree.\n\nI am really, really sorry, my love.\n\nI love you, Meri Jaan.",
    signature: 'Your Cherry Pie ♡',
  },
  page5: {
    heading: 'Some of my favourite moments are the ones with you.',
    subheading: 'Tap any photograph to open it up close.',
    photos: [
      {
        id: 'photo-1',
        frameType: 'polaroid',
        size: 'lg',
        rotation: -3,
        imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-03_at_12.18.28_AM_867f27fb.jpeg',
        caption: 'Our first date, leaving the submission behind and going out for a doughnut.',
      },
      {
        id: 'photo-2',
        frameType: 'polaroid',
        size: 'md',
        rotation: 2.5,
        imageUrl: '/assets/aistudio/WhatsApp_Image_2026-11-05_at_7.58.43_PM__3__b9d4a2b9.jpeg',
        caption: 'We explored every single café like crazy, and had our first kiss at the beach at the end of the day.',
      },
      {
        id: 'photo-3',
        frameType: 'polaroid',
        size: 'sm',
        rotation: -2,
        imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-03_at_12.16.25_AM_7539703c.jpeg',
        caption: 'You were so sick when I came to visit you, but this picture says otherwise. You look so happy and cute.',
      },
      {
        id: 'photo-4',
        frameType: 'polaroid',
        size: 'md',
        rotation: 3,
        imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-03_at_12.17.35_AM_a3937728.jpeg',
        caption: 'We look so perfect. No words.',
      },
      {
        id: 'photo-5',
        frameType: 'polaroid',
        size: 'lg',
        rotation: -1.5,
        imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-03_at_12.19.01_AM_6efb0eea.jpeg',
        caption: "I still don't get why you like this dress so much on me.",
      },
      {
        id: 'photo-6',
        frameType: 'film',
        size: 'sm',
        rotation: 0,
        imageUrl: '/assets/aistudio/WhatsApp_Image_2026-11-05_at_7.58.43_PM__4__e47f0cef.jpeg',
        caption: 'We were so into each other that we literally forgot the world. Idk why I was feeling so damn shy that day.',
      },
      {
        id: 'photo-7',
        frameType: 'film',
        size: 'sm',
        rotation: 0,
        imageUrl: '/assets/aistudio/WhatsApp_Image_2026-11-05_at_7.58.43_PM__5__54a1b99e.jpeg',
        caption: 'Your birthday eve. You were so stressed because college had been rough that day.',
      },
      {
        id: 'photo-8',
        frameType: 'film',
        size: 'sm',
        rotation: 0,
        imageUrl: '/assets/aistudio/WhatsApp_Image_2026-11-05_at_7.58.43_PM__1__61e01e53.jpeg',
        caption: "I can't believe you were so scared of putting your hand on my waist.",
      },
      {
        id: 'photo-9',
        frameType: 'film',
        size: 'sm',
        rotation: 0,
        imageUrl: '/assets/aistudio/WhatsApp_Image_2026-11-05_at_7.58.43_PM__2__9d2a8d76.jpeg',
        caption: 'This picture needs no words because it was one of the most perfect nights.',
      },
    ],
  },
  page6: {
    heading: '10 things I love about you.',
    subheading: 'Little handwritten notes, straight from my heart.',
    reasons: [
      {
        id: 1,
        title: 'Your dedication & passion',
        text: 'Your dedication and passion for your work. Sometimes it gets on my nerves because you give more attention to your work than me, but I love that you are so focused on the future.',
        accent: 'cream',
      },
      {
        id: 2,
        title: 'Your love for family',
        text: "Your love for your family—even after everything, you still love them. I hate when you love your extended family because they don't treat you right, yet you still love them.",
        accent: 'ivory',
      },
      {
        id: 3,
        title: 'Your independence',
        text: 'You being so independent. I really want to be like you someday soon.',
        accent: 'dusty',
      },
      {
        id: 4,
        title: 'How you handle everything',
        text: 'The way you manage everything on your own without any support.',
        accent: 'cream',
      },
      {
        id: 5,
        title: 'Good at everything',
        text: 'You are just good at everything, and I kind of envy that. You are good at your work, at trading, at sports, at studying, at everything else.',
        accent: 'gingham',
      },
      {
        id: 6,
        title: 'The sweetest soul',
        text: 'You are the sweetest person that I have ever met. Always caring, always nice.',
        accent: 'ivory',
      },
      {
        id: 7,
        title: 'Your gorgeous eyes',
        text: 'Your beautifully gorgeous eyes. I love them. I can look into them forever and ever.',
        accent: 'cream',
      },
      {
        id: 8,
        title: 'The scar above your eye',
        text: 'Your scar—I have to include this. I love the scar mark above your right eye; it is so sexy that I just want to keep touching it.',
        accent: 'dusty',
      },
      {
        id: 9,
        title: 'Your smile & soft lips',
        text: 'Your beautiful smile. When you smile, your whole face lights up and so does my whole world. And that smile comes with complementary beautiful, perfect, and soft lips.',
        accent: 'ivory',
      },
      {
        id: 10,
        title: 'Everything about you',
        text: 'It is unfair because all the things about you are what I love about you. 10 are not enough—even 100 is not enough.',
        accent: 'cream',
      },
    ],
  },
  page7: {
    heading: 'Songs that remind me of you.',
    subheading: 'Press play to spin the record, or open any song on YouTube.',
    tracks: [
      {
        id: 'track-1',
        title: 'Jugraafiya',
        artist: 'Udit Narayan & Shreya Ghoshal',
        note: "Because you changed my whole world's Jugraafiya. ❤️",
        audioUrl: 'https://www.youtube.com/watch?v=gRRMSF0nB0c&list=RDgRRMSF0nB0c&start_radio=1',
      },
      {
        id: 'track-2',
        title: 'Baby Now That I Found You',
        artist: 'Ella Bright',
        note: 'Because finding you felt like finding someone I never knew my heart had been searching for. ❤️',
        audioUrl: 'https://www.youtube.com/watch?v=_ODFEEHocTQ',
      },
      {
        id: 'track-3',
        title: '24/7, 365 (sunset session)',
        artist: 'elijah woods',
        note: "Because you're the person I want beside me in every little moment, today, tomorrow and every day after that. ❤️",
        audioUrl: 'https://www.youtube.com/watch?v=r8EVmdyJp-M',
      },
      {
        id: 'track-4',
        title: 'Beginning Middle End',
        artist: 'Leah Nobel',
        note: "Because I don't just want you in my happiest moments; I want you in every chapter of my life, from beginning to end. ❤️",
        audioUrl: 'https://www.youtube.com/watch?v=rOwYhw3SoN4',
      },
      {
        id: 'track-5',
        title: 'End Of Beginning',
        artist: 'Djo',
        note: "Still miss this song as your caller tune, wish you'd put it on again.",
        audioUrl: 'https://www.youtube.com/watch?v=xy3AcmW0lrQ',
      },
    ],
  },
  page8: {
    heading: 'A few little things, just for you...',
    subheading: 'Tap each coupon, note, or little heart to open it.',
    surprises: [
      {
        id: 'surprise-1',
        category: 'coupon',
        label: 'LOVE COUPON · NO. 01',
        title: 'Redeemable Anytime',
        message:
          'You can redeem this anytime for one unlimited hug from me, unlimited kisses, my undivided attention and absolutely no complaints about how clingy I am. Valid forever. No expiry date. ♡',
        redeemable: true,
      },
      {
        id: 'surprise-2',
        category: 'coupon',
        label: 'LOVE COUPON · NO. 02',
        title: 'One Peace Offering',
        message:
          "One free pass to forget the arguments for a little while, sit together, hold hands and talk about everything and nothing. No ego, no anger, just us trying to understand each other. Because you're my favourite person to make peace with.",
        redeemable: true,
      },
      {
        id: 'surprise-3',
        category: 'note',
        label: 'HIDDEN LOVE NOTE',
        title: 'Folded in Cream Paper',
        message:
          'Sometimes I get so caught up in wanting your attention that I forget how much you have going on too. I hope you never feel that your efforts go unnoticed. I see you, I appreciate you, I am proud of you, and I hope I always remain someone you can find comfort in.',
        redeemable: false,
      },
      {
        id: 'surprise-4',
        category: 'promise',
        label: 'A LITTLE PROMISE',
        title: 'From Your Cherry Pie',
        message:
          'I promise to keep learning how to love you better. To listen instead of react, to understand instead of assume, and to never let my anger speak louder than my love. I want to be your peace, your favourite person and your biggest supporter.',
        redeemable: false,
      },
      {
        id: 'surprise-5',
        category: 'heart',
        label: 'CLICKABLE HEART',
        title: 'A Tiny Reminder',
        message:
          'Just in case you forget: someone out there is ridiculously proud of you, thinks about you a little too much, misses you even after the smallest goodbyes and loves you more than she knows how to explain. That someone is your Cherry Pie.',
        redeemable: false,
      },
      {
        id: 'surprise-6',
        category: 'surprise',
        label: 'SPECIAL SURPRISE',
        title: 'Just Because It’s You',
        message:
          "No birthday, anniversary or special occasion needed. I just wanted to remind you that I would choose a thousand ordinary days with you over a thousand extraordinary days without you. I love you, Kartik Hulmukh. Just because you're you.",
        redeemable: true,
      },
    ],
  },
  page9: {
    heading: 'One last thing...',
    mainMessage:
      "I know words alone cannot undo hurt. I don't expect this little website to fix everything. I just wanted to remind you that I love you, bal, and that you are loved, cherished and so important to me.\n\nI cannot imagine my life without you. You have become the most important person in my life. You mean the world to me. Forgive me, my love.",
    closingLine: 'I love you, Meri Jaan. Always & Forever. ♡',
    signature: 'With all my heart,\nYour Cherry Pie 🍒',
  },
};
