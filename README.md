# lanvisor
外干しアドバイザー

# Github Pages
https://kuruki-alt.github.io/lanvisor/

# プライバシー

- 位置情報はブラウザのメモリにのみ保持し、localStorage や Cookie には保存しません（ページを閉じれば消えます）
- 自前サーバは持たず、GitHub Pages の静的配信のみで動作します
- 第三者 API に送る前に緯度・経度を**小数点 1 位で丸める**ため、約 11km 四方の精度に粗くしています（Open-Meteo の気象格子と同等の粗さなのでスコアに影響しません）
- 緯度・経度を送信する第三者 API は以下の 2 つです
  - [Nominatim / OpenStreetMap](https://operations.osmfoundation.org/policies/nominatim/): 都道府県・市区町村特定（初回起動時のみ呼び出し）
  - [Open-Meteo](https://open-meteo.com/en/terms): 気象データ取得（起動時と更新ボタン押下時に呼び出し）
- フォントは [Google Fonts](https://policies.google.com/privacy) CDN 経由で読み込みます。位置情報は送りませんが、IP アドレスは Google に届きます
