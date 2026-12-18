TIMEFORMAT='%R'
time curl "https://api.deepseek.com/v1/chat/completions" \
    -H "Content-Type: application/json" \
    -H "Authorization: Bearer $DEEPSEEK_API_KEY" \
    -d "{\"model\": \"deepseek-flash\",\"messages\": [{\"role\": \"user\", \"content\": \"hi, what model are you?\"}]}"
