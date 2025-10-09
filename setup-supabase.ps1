# Скрипт для настройки Supabase
# Запустите: .\setup-supabase.ps1

Write-Host "==================================" -ForegroundColor Cyan
Write-Host "  Настройка Supabase Database" -ForegroundColor Cyan
Write-Host "==================================" -ForegroundColor Cyan
Write-Host ""

# Шаг 1: Проверка браузера
Write-Host "Шаг 1: Открываем Supabase в браузере..." -ForegroundColor Green
Start-Process "https://supabase.com/dashboard/projects"
Write-Host ""

Write-Host "Инструкции:" -ForegroundColor Yellow
Write-Host "1. Войдите в аккаунт Supabase (или создайте новый)" -ForegroundColor White
Write-Host "2. Нажмите 'New Project'" -ForegroundColor White
Write-Host "3. Заполните форму:" -ForegroundColor White
Write-Host "   - Name: kennel-db" -ForegroundColor White
Write-Host "   - Database Password: придумайте пароль и СОХРАНИТЕ ЕГО!" -ForegroundColor White
Write-Host "   - Region: Europe (Frankfurt) или Europe (Stockholm)" -ForegroundColor White
Write-Host "4. Нажмите 'Create new project' и дождитесь создания (1-2 минуты)" -ForegroundColor White
Write-Host ""

# Шаг 2: Получение строки подключения
Write-Host "Шаг 2: Получение строки подключения" -ForegroundColor Green
Write-Host ""
Write-Host "После создания проекта:" -ForegroundColor Yellow
Write-Host "1. В левом меню нажмите ⚙️ Settings → Database" -ForegroundColor White
Write-Host "2. Прокрутите до 'Connection string'" -ForegroundColor White
Write-Host "3. Выберите вкладку 'URI' (НЕ Pooling!)" -ForegroundColor White
Write-Host "4. Скопируйте строку подключения" -ForegroundColor White
Write-Host ""

Write-Host "Пример строки:" -ForegroundColor Yellow
Write-Host "postgresql://postgres.xxxxxx:[YOUR-PASSWORD]@aws-0-eu-central-1.pooler.supabase.com:5432/postgres" -ForegroundColor Cyan
Write-Host ""

# Шаг 3: Ввод данных
Write-Host "Шаг 3: Настройка .env файла" -ForegroundColor Green
Write-Host ""

$ready = Read-Host "Вы скопировали строку подключения? (y/n)"

if ($ready -ne "y") {
    Write-Host "Хорошо! Скопируйте строку и запустите скрипт заново." -ForegroundColor Yellow
    exit
}

Write-Host ""
Write-Host "Вставьте скопированную строку подключения:" -ForegroundColor Yellow
$connectionString = Read-Host "DATABASE_URL"

if ([string]::IsNullOrWhiteSpace($connectionString)) {
    Write-Host "Ошибка: Строка подключения пустая!" -ForegroundColor Red
    exit
}

# Проверка формата
if (-not $connectionString.StartsWith("postgresql://")) {
    Write-Host "Предупреждение: Строка должна начинаться с 'postgresql://'" -ForegroundColor Yellow
    $confirm = Read-Host "Продолжить всё равно? (y/n)"
    if ($confirm -ne "y") {
        exit
    }
}

# Шаг 4: Обновление .env
Write-Host ""
Write-Host "Шаг 4: Обновление файла .env..." -ForegroundColor Green

$envPath = ".\.env"
$envContent = Get-Content $envPath -Raw

# Замена DATABASE_URL
$pattern = "DATABASE_URL=.*"
$replacement = "DATABASE_URL=`"$connectionString`""

$newContent = $envContent -replace $pattern, $replacement

Set-Content -Path $envPath -Value $newContent

Write-Host "✅ Файл .env обновлён!" -ForegroundColor Green
Write-Host ""

# Шаг 5: Создание таблиц
Write-Host "Шаг 5: Создание таблиц в базе данных..." -ForegroundColor Green
Write-Host ""

$migrate = Read-Host "Запустить миграцию сейчас? (y/n)"

if ($migrate -eq "y") {
    Write-Host ""
    Write-Host "Запускаем: npx prisma migrate dev --name init" -ForegroundColor Cyan
    Write-Host ""

    npx prisma migrate dev --name init

    if ($LASTEXITCODE -eq 0) {
        Write-Host ""
        Write-Host "✅ Миграция выполнена успешно!" -ForegroundColor Green
        Write-Host ""

        # Шаг 6: Seed данные
        $seed = Read-Host "Заполнить базу тестовыми данными? (y/n)"

        if ($seed -eq "y") {
            Write-Host ""
            Write-Host "Запускаем: npm run db:seed" -ForegroundColor Cyan
            Write-Host ""

            npm run db:seed

            if ($LASTEXITCODE -eq 0) {
                Write-Host ""
                Write-Host "✅ База данных заполнена тестовыми данными!" -ForegroundColor Green
                Write-Host ""

                # Шаг 7: Открыть Prisma Studio
                $studio = Read-Host "Открыть Prisma Studio для просмотра данных? (y/n)"

                if ($studio -eq "y") {
                    Write-Host ""
                    Write-Host "Запускаем Prisma Studio..." -ForegroundColor Cyan
                    Write-Host "Откроется в браузере: http://localhost:5555" -ForegroundColor Cyan
                    Write-Host ""
                    Start-Process "http://localhost:5555"
                    npm run db:studio
                }
            } else {
                Write-Host ""
                Write-Host "❌ Ошибка при заполнении данных!" -ForegroundColor Red
                Write-Host "Проверьте логи выше" -ForegroundColor Yellow
            }
        }
    } else {
        Write-Host ""
        Write-Host "❌ Ошибка при миграции!" -ForegroundColor Red
        Write-Host ""
        Write-Host "Возможные причины:" -ForegroundColor Yellow
        Write-Host "1. Неправильная строка подключения" -ForegroundColor White
        Write-Host "2. Неправильный пароль (замените [YOUR-PASSWORD] на реальный пароль)" -ForegroundColor White
        Write-Host "3. Проблемы с сетью" -ForegroundColor White
        Write-Host ""
        Write-Host "Проверьте файл .env и попробуйте снова" -ForegroundColor Yellow
    }
}

Write-Host ""
Write-Host "==================================" -ForegroundColor Cyan
Write-Host "  Настройка завершена!" -ForegroundColor Cyan
Write-Host "==================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "📚 Дополнительная документация:" -ForegroundColor Yellow
Write-Host "   - SUPABASE_SETUP.md - подробная инструкция" -ForegroundColor White
Write-Host "   - DATABASE_QUICKSTART.md - быстрый старт" -ForegroundColor White
Write-Host ""
Write-Host "🔧 Полезные команды:" -ForegroundColor Yellow
Write-Host "   npm run db:migrate  - применить миграции" -ForegroundColor White
Write-Host "   npm run db:seed     - заполнить данные" -ForegroundColor White
Write-Host "   npm run db:studio   - открыть GUI" -ForegroundColor White
Write-Host ""
