<!-- logo -->
<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="about/logo-dark.svg">
    <img src="about/logo.svg" height="84" alt="Spread the Passion">
  </picture>
</p>
<!-- /logo -->

# Spread the Passion

A one page website, in English and Arabic, for Spread the Passion, a Kuwaiti not-for-profit founded in 2010 that connects volunteers with work that needs them. It tells who they are, what they have worked on and with whom, and how to volunteer.

See it at [siteq8.github.io/sp](https://siteq8.github.io/sp/). A link with `?lang=ar` opens the Arabic side, and the choice is kept for the next visit. The organization's own website is [spreadthepassion.org](https://spreadthepassion.org).

<p align="center"><img src="about/shot-en.webp" width="760" alt="The first screen: Make giving part of your living, beside the mark of the organization"></p>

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
| `about/` | The page about this site, its fonts, the first visit note and the tour |

## Change the words

Every text is a pair, English first:

```html
<span lang="en">Who we are</span><span lang="ar">من نحن</span>
```

Change both. The phone number is in two links in the contact part, `wa.me` and `tel:`.

<!-- about -->
## About

A page in Arabic and English about Spread the Passion, a Kuwaiti not-for-profit, with its programs, the institutions it has worked with and a direct way to volunteer. It is by [Ali AlEnezi](https://3li.info), a senior security architect in Kuwait. Every sentence of the page is written in Arabic and English on the same line, so when a program or a phone number changes both are corrected together and neither language falls behind.

<div dir="rtl">

## عن الأداة

صفحة بالعربية والإنجليزية تعرف بمنظمة سبرد ذا باشن الكويتية وبرامجها والجهات التي عملت معها، وتوصل من يريد التطوع إليها مباشرة.

الأداة من إعداد [علي العنزي](https://3li.info)، وهو مهندس وقيادي في أمن المعلومات في الكويت.

كل جملة في الصفحة مكتوبة بالعربية والإنجليزية في سطر واحد، فإذا تغير برنامج أو رقم هاتف عدلت الجملتان معا ولم تسبق لغة أختها.

</div>
<!-- /about -->

## Licence

The code is under the MIT licence, see [LICENSE](LICENSE). The name and the logo belong to Spread the Passion.
