import { BirthdayContent } from '../types';

import utariImg from '../assets/images/utari_profile_1785852479891.jpg';
import photo1Img from '../assets/images/memory_photo1_1785852494972.jpg';
import photo2Img from '../assets/images/memory_photo2_1785852510761.jpg';
import photo3Img from '../assets/images/memory_photo3_1785852532148.jpg';
import photo4Img from '../assets/images/memory_photo4_1785852550392.jpg';
import envelopeImg from '../assets/images/envelope_seal_1785852565553.jpg';

export const defaultBirthdayData: BirthdayContent = {
  recipientName: 'Utari',
  senderName: 'Nanda',
  profileImage: utariImg,
  envelopeImage: envelopeImg,
  page1: {
    miniTitle: 'A Little Gift For You',
    title: 'Happy Birthday',
    text: [
      'Ini bukanlah sebuah hadiah.',
      'Ini bukan juga sebuah perayaan.',
      'Ini hanyalah sebuah ucapan...',
      'Untuk seseorang yang berhasil membuat dunia menjadi lebih indah.'
    ],
    buttonText: '🎁 Buka Hadiah'
  },
  page2: {
    title: 'HAPPY BIRTHDAY',
    welcome: 'Selamat Datang Utari',
    text: [
      'Hari ini adalah hari yang spesial.',
      'Karena hari ini...',
      'Orang yang sangat luar biasa bertambah usia.'
    ],
    buttonText: 'Lanjut →'
  },
  page3: {
    title: '📸 Foto Kenangan',
    subtitle: 'Ada beberapa momen kecil yang selalu membuatku tersenyum.',
    photos: [
      {
        id: '1',
        image: photo1Img,
        caption: 'Terima kasih untuk semua cerita.',
        date: 'Kenangan Manis'
      },
      {
        id: '2',
        image: photo2Img,
        caption: 'Salah satu hari yang tak akan kulupakan.',
        date: 'Momen Istimewa'
      },
      {
        id: '3',
        image: photo3Img,
        caption: 'Senyummu selalu menjadi favoritku.',
        date: 'Favoritku'
      },
      {
        id: '4',
        image: photo4Img,
        caption: 'Semoga semua kebahagiaan selalu bersamamu.',
        date: 'Doa Terbaik'
      }
    ],
    buttonText: '💌 Buka Surat'
  },
  page4: {
    subtitle: 'Ada sesuatu yang ingin kusampaikan.',
    buttonText: 'Buka Surat'
  },
  page5: {
    title: '💌 Untuk Utari',
    paragraphs: [
      'Hai...',
      'Selamat ulang tahun, Utari.',
      'Semoga di umur yang baru ini kamu selalu diberi kesehatan, kebahagiaan, dan keberanian untuk mengejar semua mimpi yang kamu inginkan.',
      'Terima kasih sudah menjadi seseorang yang pernah membawa banyak warna dalam hidupku.',
      'Mungkin kamu tidak menyadari seberapa besar pengaruhmu, tapi aku benar-benar bersyukur pernah mengenalmu.',
      'Aku tidak berharap apa pun selain melihatmu bahagia.',
      'Selamat menikmati setiap langkah baru di hidupmu.',
      'Happy Birthday ❤️'
    ],
    buttonText: 'Terakhir →'
  },
  page6: {
    title: 'Happy Birthday',
    recipientHeader: 'Utari ❤️',
    paragraphs: [
      'Kalau suatu hari nanti kamu merasa lelah...',
      'Ingat ya, kamu lebih kuat daripada yang kamu kira.',
      'Tetap tersenyum.',
      'Tetap menjadi dirimu.',
      'Karena dunia membutuhkan versi terbaikmu. 😊',
      'Semoga hari ini dan seterusnya dipenuhi tawa.',
      'Dipenuhi orang-orang yang mencintaimu.',
      'Dan dipenuhi kebahagiaan. ❤️',
      'Terima kasih sudah membuka hadiah kecil ini.'
    ],
    buttonText: '🌙 Lihat Langit'
  },
  page7: {
    title: 'Terima kasih...',
    paragraphs: [
      'Sudah menjadi bagian dari salah satu cerita terindah dalam hidupku.',
      'Semoga setiap harimu selalu dipenuhi kebahagiaan.',
      'Selamat ulang tahun.'
    ],
    signature: '— Nanda ❤️'
  }
};
