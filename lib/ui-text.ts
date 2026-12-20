import { site } from "@/lib/site";

// Words that belong to the interface itself. Page copy lives in the pages.
const ru = {
  menu: "Меню",
  close: "Закрыть",
  cancel: "Отмена",
  undo: "Вернуть",
  skip: "К содержанию",
  theme: "Сменить тему",
  name: "Имя",
  email: "Почта",
  message: "Сообщение",
  send: "Отправить",
  sending: "Отправляем",
  sent: "Сообщение отправлено. Ответим на вашу почту.",
  sendFailed: "Не удалось отправить. Попробуйте ещё раз чуть позже.",
  needName: "Напишите, как к вам обращаться",
  needEmail: "Проверьте адрес почты",
  needMessage: "Напишите пару слов",
  notFound: "Такой страницы нет",
  notFoundText: "Возможно, адрес изменился или в ссылке опечатка.",
  home: "На главную",
};

const en: typeof ru = {
  menu: "Menu",
  close: "Close",
  cancel: "Cancel",
  undo: "Undo",
  skip: "Skip to content",
  theme: "Switch theme",
  name: "Name",
  email: "Email",
  message: "Message",
  send: "Send",
  sending: "Sending",
  sent: "Message sent. We will reply by email.",
  sendFailed: "The message was not sent. Please try again a little later.",
  needName: "Tell us your name",
  needEmail: "Check the email address",
  needMessage: "Write a few words",
  notFound: "This page does not exist",
  notFoundText: "The address may have changed, or the link has a typo.",
  home: "Back to home",
};

const ky: typeof ru = {
  menu: "Меню",
  close: "Жабуу",
  cancel: "Жокко чыгаруу",
  undo: "Кайтаруу",
  skip: "Мазмунга өтүү",
  theme: "Теманы алмаштыруу",
  name: "Атыңыз",
  email: "Почта",
  message: "Билдирүү",
  send: "Жөнөтүү",
  sending: "Жөнөтүлүүдө",
  sent: "Билдирүү жөнөтүлдү. Почтаңызга жооп беребиз.",
  sendFailed: "Жөнөтүлгөн жок. Бир аздан кийин кайра аракет кылыңыз.",
  needName: "Атыңызды жазыңыз",
  needEmail: "Почта дарегин текшериңиз",
  needMessage: "Бир нече сөз жазыңыз",
  notFound: "Мындай барак жок",
  notFoundText: "Дарек өзгөргөн же шилтемеде ката болушу мүмкүн.",
  home: "Башкы бетке",
};

export const texts = { ru, ky, en };
/** For server code. Client components use useT() from components/ui/text. */
export const t = texts[site.lang];
