# Large Language Models Seminar · UW–Madison

Site du séminaire 2027. La page publique est en anglais.

## Modifier le site

- `index.html` contient le formulaire d’accès et `access.js` valide le code dans le navigateur. Les fichiers du site restent publics sur GitHub Pages.
- `seminar.html` contient la présentation et le programme. Dans la section `schedule`, remplacez « Date to be announced » pour chaque séance quand sa date est confirmée.
- `styles.css` contient la mise en page, la typographie et les couleurs.
- `assets/` contient les logos officiels. [Kit numérique UW–Madison](https://brand.wisc.edu/resource/uw-institutional-logos-for-web-digital-use/) · [Ressources médias du CAI](https://cai.wisc.edu/media/)

Pour tester le site et le formulaire en local, lancez cette commande depuis la racine du dépôt.

```sh
python3 -m http.server 8000
```

Puis ouvrez [localhost:8000](http://localhost:8000/).

## Publier sur GitHub Pages

Une fois les fichiers poussés sur `main`, ouvrez **Settings → Pages** dans le dépôt GitHub. Choisissez **Deploy from a branch**, sélectionnez **main** et **/(root)**, puis cliquez sur **Save**. GitHub indique l’URL de la page dans les réglages Pages. [Documentation GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
