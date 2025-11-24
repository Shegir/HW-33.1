const gulp = require('gulp');
const sass = require('gulp-sass')(require('sass'));
const autoprefixer = require('gulp-autoprefixer');
const cleanCSS = require('gulp-clean-css');
const rename = require('gulp-rename');
const browserSync = require('browser-sync').create();

// Компиляция SCSS в CSS
gulp.task('scss', function() {
    return gulp.src('./src/scss/styles.scss')
        .pipe(sass().on('error', sass.logError))
        .pipe(autoprefixer())
        .pipe(cleanCSS())
        .pipe(rename({ suffix: '.min' }))
        .pipe(gulp.dest('./dist/css'))
        .pipe(browserSync.stream());
});

// Копирование HTML
gulp.task('html', function() {
    return gulp.src('./src/index.html')
        .pipe(gulp.dest('./dist'))
        .pipe(browserSync.stream());
});

// Запуск сервера и наблюдение за изменениями
gulp.task('serve', function() {
    browserSync.init({
        server: './dist'
    });

    gulp.watch('./src/scss/**/*.scss', gulp.series('scss'));
    gulp.watch('./src/index.html', gulp.series('html'));
});

// Задача по умолчанию
gulp.task('default', gulp.series('scss', 'html', 'serve'));
