export type PageId = 'loading' | 'page1' | 'page2' | 'page3' | 'page4' | 'page5' | 'page6' | 'page7';

export interface PolaroidPhoto {
  id: string;
  image: string;
  caption: string;
  date?: string;
  location?: string;
}

export interface BirthdayContent {
  recipientName: string;
  senderName: string;
  profileImage: string;
  envelopeImage: string;
  page1: {
    miniTitle: string;
    title: string;
    text: string[];
    buttonText: string;
  };
  page2: {
    title: string;
    welcome: string;
    text: string[];
    buttonText: string;
  };
  page3: {
    title: string;
    subtitle: string;
    photos: PolaroidPhoto[];
    buttonText: string;
  };
  page4: {
    subtitle: string;
    buttonText: string;
  };
  page5: {
    title: string;
    paragraphs: string[];
    buttonText: string;
  };
  page6: {
    title: string;
    recipientHeader: string;
    paragraphs: string[];
    buttonText: string;
  };
  page7: {
    title: string;
    paragraphs: string[];
    signature: string;
  };
}
