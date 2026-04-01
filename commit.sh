#!/bin/bash

year=2026
month=04

messages=(
"update project files"
"fix small bug"
"improve styles"
"refactor code"
"add new feature"
"update README"
"clean code"
"minor improvements"
"optimize performance"
"update components"
)

# 1 dan 31 gacha kunlar
all_days=($(seq 1 31))

# random 10 kun tanlash
random_days=($(printf "%s\n" "${all_days[@]}" | shuf -n 10))

echo "🚀 Commits $year-$month oyiga joylashtirilmoqda..."

for day in "${random_days[@]}"
do
  commits=$((RANDOM % 4 + 1))

  for ((j=1; j<=commits; j++))
  do
    hour=$(printf "%02d" $((RANDOM % 24)))
    minute=$(printf "%02d" $((RANDOM % 60)))
    day_padded=$(printf "%02d" $day)

    date="${year}-${month}-${day_padded}T${hour}:${minute}:00"

    # kichik o'zgarishlar
    echo "Update $date" >> .build_log
    echo "# $date" >> .gitignore

    git add .

    msg=${messages[$RANDOM % ${#messages[@]}]}

    GIT_AUTHOR_DATE="$date" GIT_COMMITTER_DATE="$date" git commit -m "$msg" --quiet
  done

  echo "✅ $year-$month-$day_padded sanasiga commitlar qo'shildi."
done

echo "------"
echo "Tayyor!"
echo "Endi push qiling:"
echo "git push origin main"