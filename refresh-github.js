// Saves your public project list to js/github.json, which the site shows when GitHub refuses a visitor's request.
// Runs automatically when you publish with daily-sites\publish.js
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const installed = 'C:\\Program Files\\GitHub CLI\\gh.exe';
const gh = fs.existsSync(installed) ? installed : 'gh';
const repos = JSON.parse(execFileSync(gh, ['api', 'users/maxkafarati-cpu/repos?sort=pushed&per_page=30'], { encoding: 'utf8' }));
const list = repos.filter(r => !r.fork && r.name !== 'austin-portfolio')   // this site itself is not a "project" on its own page
  .slice(0, 12).map(r => ({ name: r.name, description: r.description, language: r.language, pushed_at: r.pushed_at, homepage: r.homepage, html_url: r.html_url, fork: false }));
fs.writeFileSync(path.join(__dirname, 'js', 'github.json'), JSON.stringify(list, null, 1) + '\n');
console.log('Saved ' + list.length + ' project(s) to js/github.json');
