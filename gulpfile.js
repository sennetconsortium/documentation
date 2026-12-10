const gulp = require('gulp')
const babel = require('gulp-babel')
const concat = require('gulp-concat')
const plumber = require('gulp-plumber')
const pug = require('gulp-pug')
const lang = require('./docs/lang/en.json')
const stylus = require('stylus')
const header = require('gulp-header')
const { exec } = require('child_process')
const { Transform } = require('stream')

const pkg = require('./package.json')
const banner = [
    '/**',
    ' * <%= pkg.name %> - <%= pkg.description %>',
    ' * @version v<%= pkg.version %>',
    ' * @link <%= pkg.homepage %>',
    ' * @date <%= date %>',
    ' */',
    ''
].join('\n')

function js(cb) {
    return gulp
        .src(['node_modules/babel-polyfill/dist/polyfill.js', 'src/js/*.js'])
        .pipe(plumber())
        .pipe(concat('main.js'))
        .pipe(
            babel({
                presets: [
                    [
                        '@babel/preset-env',
                        {
                            modules: false
                        }
                    ]
                ]
            })
        )
        .pipe(header(banner, { pkg, date: new Date() }))
        .pipe(gulp.dest('docs/js'))
}

gulp.task('js', js)

const locals = {
    _m: lang,
    _t: function (s, m) {
        m = m || {}
        return m[s] || s
    }
}

function html() {
    return gulp
        .src(['./src/pug/layouts/**/*.pug'])
        .pipe(
            pug({
                pretty: true,
                locals
            })
        )
        .pipe(gulp.dest('docs/_includes/'))
}

gulp.task('html-layouts', html)

function html2() {
    return gulp
        .src(['./src/pug/docs/**/*.pug'])
        .pipe(
            pug({
                pretty: true,
                locals
            })
        )
        .pipe(gulp.dest('docs/'))
}

gulp.task('html-pages', html2)


function compileStylus(options = {}) {
  return new Transform({
    objectMode: true,
    transform(file, enc, callback) {
      if (file.isNull()) return callback(null, file);
      
      stylus(file.contents.toString(), { filename: file.path, ...options })
        .render((err, css) => {
          if (err) return callback(err);
          file.contents = Buffer.from(css);
          file.extname = '.css';
          callback(null, file);
        });
    }
  });
}

function css() {
    return gulp
        .src('./src/styles/main.styl')
        .pipe(
            compileStylus({
                compress: true
            })
        )
        .pipe(header(banner, { pkg, date: new Date() }))
        .pipe(gulp.dest('docs/css/'))
}

gulp.task('css', css)

function touch() {
    try {
        exec('npm run css', (error, stdout, stderr) => {})
    } catch (e) {}
}

gulp.task('touch', touch)

exports.default = function () {
    gulp.watch('src/pug/**/*.pug', gulp.series(html, html2))
    gulp.watch('src/js/*.js', js)
    gulp.watch('src/styles/**/*.styl', touch)
}

// Site search 
const fs = require('fs');
const path = require('path');
const { DOMParser } = require('@xmldom/xmldom');
let marked = {}
let searchDict = {}

function writeToFile(content, method = 'appendFile') {
    fs[method]('./docs/js/site-search-data.json', content, (err) => {
        if (err) {
            console.error('Error writing file:', err);
            return;
        }
    })
}

function createIndex(path, statsSync) {
    const urlPath = path.replace('docs/', '')
    console.log(path)
    fs.readFile(path, 'utf8', (err, data) => {
        try {
            let htmlString = data
            const parser = new DOMParser();
            let doc
            if (path.indexOf('.md') > -1) {
                htmlString = marked.parse(data)
                doc = parser.parseFromString(`<div>${htmlString}</div>`, 'text/html');
            } else {
                doc = parser.parseFromString(htmlString, 'text/html');
            }
            if (!doc) return;
            
            const headerTags = ['h1', 'h2', 'h3', 'h4']
            for (let tag of headerTags) {
                const headerCollection = doc.getElementsByTagName(tag)
                const headers = Array.from(headerCollection);
                if (headers.length) {
                    let content = ''
                    for (let h of headers) {
                        let title = h.textContent.replaceAll('"', "'").replace(/(\r?\n|\vert{}\r)/g, ' ').trim()
                        if (h.textContent != 'Table of Contents' && !searchDict[title+urlPath] && !title.includes('layout: ')) {
                            content += `{
                                "title": "${title}",
                                "mod": "${statsSync.trim()}",
                                "tag": "${tag}",
                                "tagId": "${h.getAttribute('id')}",
                                "path": "/${urlPath.replace(new RegExp(/(index\.(html|md)|\.(html|md))/), '')}"
                            },`
                            searchDict[title+urlPath] = true
                        }
                        
                    }
                    writeToFile(content)
                }
            }
        } catch(e) {
            console.error('Index error: ', path, e)
        }    
    }); 
}


function getAllFilesRecursively(directoryPath) {
    let filePaths = [];
    const filesAndFolders = fs.readdirSync(directoryPath);
    const excludedNames = ['_site', '_layouts', '_includes', '.sass-cache', 'js', ];
    const filteredContents = filesAndFolders.filter(item => !excludedNames.includes(item));

    for (const item of filteredContents) {
        const fullPath = path.join(directoryPath, item);
        const stats = fs.statSync(fullPath);

        if (stats.isFile()) {
            filePaths.push(fullPath);
        } else if (stats.isDirectory()) {
            filePaths = filePaths.concat(getAllFilesRecursively(fullPath));
        }
    }
    
    for (let f of filePaths) {
        if ( f.indexOf('.html') > -1 || f.indexOf('.md') > -1 ) {
            try {
                exec('git log -1 --format="%ad" -- '+f, (error, stdout, stderr) => {
                    createIndex(f, stdout)
                })
            } 
            catch (err) {
                console.error('Error getting file stats synchronously:', err);
            }   
        }
    }

    return filePaths;
}

function buildSearchIndicies(done) {
    
    import('marked')
      .then(module => {
        marked = module
        writeToFile('[', 'writeFile')
        getAllFilesRecursively('./docs')
        done()
      })
      .catch(error => {
        console.error('Failed to load module:', error);
      })
}

function endBuildSearchIndicies(done) {
    writeToFile('{}]')
    done()
}

gulp.task('search', buildSearchIndicies)
gulp.task('searchEnd', endBuildSearchIndicies)