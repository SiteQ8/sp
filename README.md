# <img src="about/mark.svg" width="36" height="36" alt="" align="center"> Spread the Passion

<!-- film -->
![Ten seconds of the page of Spread the Passion: the four programs, the institutions it has worked with, then the button that opens a chat in WhatsApp](about/flow.gif)

Spread the Passion, its programs and how to volunteer.

**[Open it](https://siteq8.github.io/sp/)** | [How it works](https://siteq8.github.io/sp/about/) | [بالعربية](#بالعربية)
<!-- /film -->

A one-page website, in English and Arabic, for Spread the Passion, a Kuwaiti not-for-profit founded in 2010 that connects volunteers with work that needs them. It tells who they are, what they have worked on and with whom, and how to volunteer.

A link with `?lang=ar` opens the Arabic side, and the choice is kept for the next visit. The organization's own website is [spreadthepassion.org](https://spreadthepassion.org).

## How it is built

One HTML file with its own styles and a short script for the language. There is no build and nothing is loaded from other sites.

```bash
git clone https://github.com/SiteQ8/sp.git
cd sp
python3 -m http.server 8000     # http://localhost:8000
```

| Path | What it holds |
| --- | --- |
| `index.html` | The page, with each sentence in both languages side by side |
| `assets/mark.svg` | The mark of the organization, redrawn as curves from its logo so that it stays sharp at any size |
| `about/` | The page that explains the team and lets a visitor write a first message to it, the fonts, the first visit note and the tour |

## Change the words

Every text is a pair, English first:

```html
<span lang="en">Who we are</span><span lang="ar">من نحن</span>
```

Change both. The phone number is in two links in the contact part, `wa.me` and `tel:`.

<!-- about -->
## The author

This page is the work of [Ali AlEnezi](https://3li.info), a senior security architect in Kuwait and the author of [Cybersecurity in the Gulf](https://cyberingulf.3li.info/). [My other tools](https://github.3li.info/)

<div dir="rtl">

## بالعربية

<!-- film-ar -->
![عشر ثوان من صفحة سبرد ذا باشن، البرامج الأربعة ثم الجهات التي عملت معها ثم الزر الذي يفتح محادثة في واتساب](about/flow-ar.gif)

برامج سبرد ذا باشن وكيف تتطوع فيها.

**[افتحها](https://siteq8.github.io/sp/)** | [شرحها](https://siteq8.github.io/sp/about/ar/)
<!-- /film-ar -->

صفحة واحدة بالعربية والإنجليزية تعرف بمنظمة سبرد ذا باشن الكويتية غير الربحية، وفيها من هي وفيم شارك متطوعوها ومع من عملت، وزر يفتح محادثة معها في واتساب لمن أراد أن يتطوع.

كل جملة مكتوبة بالعربية والإنجليزية في سطر واحد من الملف، فإذا تغير برنامج أو رقم هاتف عدلت الجملتان معا ولم تسبق لغة أختها.

الصفحة من عمل [علي العنزي](https://3li.info)، وهو مهندس وقيادي في أمن المعلومات في الكويت ومؤلف [«المرجع الخليجي الشامل في الأمن السيبراني»](https://gulfcyber.3li.info/)، و[هذه بقية أدواتي](https://github.3li.info/ar/).

</div>
<!-- /about -->

## License

The code is under the MIT license, see [LICENSE](LICENSE). The name and the logo belong to Spread the Passion.
