// 4. Sınıf Türkçe - Kayıp Kitabın İzinde (Senaryo Verileri)
const BOOKS = [
  {
    id: 'doga',
    title: 'Doğa İçin Geri Dönüşüm',
    topic: 'Çevre bilinci ve geri dönüşüm.',
    summary: 'Renkli geri dönüşüm kutuları, doğa ve çocukların çevremizi korumak için attığı adımlar anlatılıyor.',
    img: 'assets/kitap-doga.png',
    emoji: '♻️',
    gradient: 'linear-gradient(135deg, #22c55e, #15803d)'
  },
  {
    id: 'tohum',
    title: 'Kaçak Tohum Tanesi',
    topic: 'Tohum, doğa ve yaşam.',
    summary: 'Buğday tarlası, tohum, filiz ve sevimli bir korkuluğun doğadaki merak uyandıran yolculuğu anlatılıyor.',
    img: 'assets/kitap-tohum.png',
    emoji: '🌾',
    gradient: 'linear-gradient(135deg, #eab308, #b45309)'
  },
  {
    id: 'yeldegirmeni',
    title: 'Yaşlı Yel Değirmeni',
    topic: 'Geleneksel yaşam ve kültürel miras.',
    summary: 'Yel değirmeni, kır manzarası ve çiçekler eşliğinde geçmiş ile bugün arasındaki bağ anlatılıyor.',
    img: 'assets/kitap-yeldegirmeni.png',
    emoji: '🌬️',
    gradient: 'linear-gradient(135deg, #3b82f6, #1d4ed8)'
  }
];

let currentScene = 1;
let inspectedBookId = null;
let selectedBook = null;

// DOM Referansları
const sceneNumberTag = document.getElementById('sceneNumberTag');
const sceneTitleEl = document.getElementById('sceneTitle');
const objectsLayer = document.getElementById('sceneObjectsLayer');
const dialogueTextEl = document.getElementById('dialogueText');
const duruContainer = document.getElementById('duruContainer');
const duruImg = document.getElementById('duruImg');
const btnPrev = document.getElementById('btnPrev');
const btnAudio = document.getElementById('btnAudio');
const btnHint = document.getElementById('btnHint');
const feedbackOverlay = document.getElementById('feedbackOverlay');

// Duru'nun Yüz İfadesini Değiştir (Varsa ilgili görseli yükler)
function setDuruMood(mood) {
  // mood: 'normal', 'mutlu', 'dusunen'
  if (duruImg.style.display !== 'none') {
    duruImg.src = `assets/duru-${mood}.png`;
  }
  const mouth = document.getElementById('duruMouth');
  if (mouth) {
    if (mood === 'mutlu') mouth.setAttribute('d', 'M92,124 Q110,145 128,124');
    else if (mood === 'dusunen') mouth.setAttribute('d', 'M98,130 Q110,126 122,130');
    else mouth.setAttribute('d', 'M95,126 Q110,140 125,126');
  }
}

// Türkçe Seslendirme (TTS)
function speak(text) {
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = 'tr-TR';
  utter.rate = 0.95;
  window.speechSynthesis.speak(utter);
}

btnAudio.addEventListener('click', () => speak(dialogueTextEl.textContent));

btnPrev.addEventListener('click', () => {
  if (currentScene > 1) goToScene(currentScene - 1);
});

btnHint.addEventListener('click', () => {
  if (currentScene === 5) {
    showFeedback({
      isSuccess: false,
      badge: 'İPUCU',
      message: 'Güvenilir bir bilgi kaynağında bilginin nereden alındığı ve hangi dayanaklara bağlı olduğu anlaşılmalıdır. Bu özellikleri hangi kaynakta görebiliyoruz?',
      buttonLabel: 'ANLADIM'
    });
  }
});

// Üst Rozet/Görev Yuvalarını Güncelle
function updateBadges(scene) {
  const slots = document.querySelectorAll('.badge-slot');
  slots.forEach(slot => {
    const taskNum = Number(slot.dataset.task);
    slot.classList.remove('active', 'completed');
    if (taskNum === 1) {
      if (scene === 3) slot.classList.add('active');
      if (scene > 3) slot.classList.add('completed');
    } else if (taskNum === 2) {
      if (scene === 4 || scene === 5) slot.classList.add('active');
      if (scene > 5) slot.classList.add('completed');
    } else if (taskNum === 3) {
      if (scene === 6) slot.classList.add('active');
      if (scene === 7) slot.classList.add('completed');
    }
  });
}

// Geri Bildirim Penceresini Göster
function showFeedback({ isSuccess, badge, message, buttonLabel, onContinue }) {
  const panel = document.getElementById('feedbackPanel');
  const badgeEl = document.getElementById('feedbackBadge');
  const msgEl = document.getElementById('feedbackMessage');
  const btnsEl = document.getElementById('feedbackButtons');

  panel.className = isSuccess ? 'feedback-panel' : 'feedback-panel warning';
  badgeEl.textContent = badge;
  msgEl.textContent = message;
  btnsEl.innerHTML = '';

  const btn = document.createElement('button');
  btn.className = isSuccess ? 'action-btn' : 'retry-btn';
  btn.textContent = buttonLabel;
  btn.onclick = () => {
    feedbackOverlay.classList.add('hidden');
    if (onContinue) onContinue();
  };
  btnsEl.appendChild(btn);

  feedbackOverlay.classList.remove('hidden');
  speak(message);
}

// Sahne Geçiş Yöneticisi (Senaryodaki 7 Sahne Birebir)
function goToScene(scene) {
  currentScene = scene;
  sceneNumberTag.textContent = `SAHNE ${scene} / 7`;
  btnPrev.disabled = (scene === 1);
  btnHint.classList.toggle('hidden', scene !== 5);
  feedbackOverlay.classList.add('hidden');
  objectsLayer.innerHTML = '';
  objectsLayer.classList.remove('full-width');
  duruContainer.classList.remove('center-stage');
  setDuruMood('normal');
  updateBadges(scene);

  switch (scene) {
    // SAHNE 1 – KÜTÜPHANEYE HOŞ GELDİNİZ
    case 1:
      sceneTitleEl.textContent = 'KÜTÜPHANEYE HOŞ GELDİNİZ';
      dialogueTextEl.textContent = 'Merhaba! Kütüphanemize hoş geldiniz. Bugün Kitap Tanıtım Günü için birlikte çalışacağız. Önce ilgimizi çeken bir kitap seçeceğiz. Ardından seçtiğimiz kitapla ilgili bir bilgiyi araştırarak doğru olup olmadığını anlamaya çalışacağız. Hazırsak araştırmamıza başlayalım!';
      objectsLayer.innerHTML = `
        <div class="stage-prompt" style="font-size: 1.5rem; padding: 18px 36px;">
          📖 KAYIP KİTABIN İZİNDE
        </div>
        <button class="action-btn" onclick="goToScene(2)">BAŞLAYALIM ▶</button>
      `;
      break;

    // SAHNE 2 – ARAŞTIRMA GÖREVİMİZ
    case 2:
      sceneTitleEl.textContent = 'ARAŞTIRMA GÖREVİMİZ';
      dialogueTextEl.textContent = 'Araştırmamızda üç görevimiz var. Önce kitapları inceleyip ilgimizi çeken kitabı seçeceğiz. Sonra seçtiğimiz kitapla ilgili bir bilgiyi araştıracağız. Son olarak da hangi bilgi kaynağına güvenebileceğimizi belirleyip kararımızı açıklayacağız. Haydi, görevlerimizi inceleyelim!';
      objectsLayer.innerHTML = `
        <div class="stage-prompt">ARAŞTIRMA GÖREVİMİZ</div>
        <div class="objects-row">
          <div class="hotspot-card" style="cursor:default;">
            <span style="font-size:2.6rem;">🔍</span>
            <h3>1. Adım</h3>
            <p>Kitapları inceleyelim.</p>
          </div>
          <div class="hotspot-card" style="cursor:default;">
            <span style="font-size:2.6rem;">📚</span>
            <h3>2. Adım</h3>
            <p>İlgimizi çeken kitabı seçelim.</p>
          </div>
          <div class="hotspot-card" style="cursor:default;">
            <span style="font-size:2.6rem;">⚖️</span>
            <h3>3. Adım</h3>
            <p>Bilgi kaynaklarını karşılaştıralım.</p>
          </div>
        </div>
        <button class="action-btn" onclick="goToScene(3)">DEVAM ET ➔</button>
      `;
      break;

    // SAHNE 3 – KİTABIMIZI SEÇELİM
    case 3:
      sceneTitleEl.textContent = 'KİTABIMIZI SEÇELİM';
      dialogueTextEl.textContent = 'Birbirinden güzel üç kitap hazırladık. Kitapların kapaklarını ve tanıtım yazılarını dikkatlice inceleyelim. Kitapların konularını karşılaştıralım ve ilgimizi en çok çeken kitabı seçelim. Bakalım, hangi kitabı okumak istiyoruz?';
      renderBooksScene();
      break;

    // SAHNE 4 – BU BİLGİ DOĞRU MU?
    case 4:
      sceneTitleEl.textContent = 'BU BİLGİ DOĞRU MU?';
      dialogueTextEl.textContent = 'Seçtiğimiz kitapla ilgili bir bilgi duydum. Bu kitabın okul kütüphanemizde en çok ödünç alınan kitap olduğunu söylüyorlar. Peki, bu bilginin doğru olup olmadığını nasıl anlayabiliriz? Duyduğumuz her bilgiye hemen inanmalı mıyız, yoksa araştırmalı mıyız? Haydi, birlikte inceleyelim!';
      const activeBook = selectedBook || BOOKS[0];
      objectsLayer.innerHTML = `
        <div class="objects-row" style="align-items: center;">
          <div class="hotspot-card selected" style="cursor:default; max-width:250px;">
            <div class="book-visual" style="background:${activeBook.gradient}">
              <img src="${activeBook.img}" alt="${activeBook.title}" onerror="this.style.display='none'">
              <span class="emoji">${activeBook.emoji}</span>
            </div>
            <h3>${activeBook.title}</h3>
            <small>${activeBook.topic}</small>
          </div>
          <div class="hotspot-card source-hotspot" style="cursor:default; border-color: var(--accent);">
            <h3>❓🔎 Araştırılacak Bilgi Kartı</h3>
            <p style="font-size:1.15rem; font-weight:800; color:#b45309; margin: 8px 0;">
              "Seçtiğimiz kitap, okul kütüphanemizde en çok ödünç alınan kitaptır."
            </p>
            <p style="font-size:0.92rem; color:#475569;">
              Duyduğumuz bu bilginin doğru olup olmadığını kanıtlamak için kütüphanedeki kaynakları incelemeliyiz.
            </p>
          </div>
        </div>
        <button class="action-btn" onclick="goToScene(5)">KAYNAKLARI İNCELEYELİM ➔</button>
      `;
      break;

    // SAHNE 5 – KAYNAKLARI KARŞILAŞTIRALIM
    case 5:
      sceneTitleEl.textContent = 'HANGİ KAYNAK DAHA GÜVENİLİR?';
      dialogueTextEl.textContent = 'İşte karşımızda iki farklı bilgi kaynağı var. Birincisi kütüphanemizin ödünç alma kayıtları, ikincisi ise kimin paylaştığı belli olmayan bir ileti. Şimdi bu iki kaynağı dikkatlice inceleyelim. Bilginin doğruluğunu araştırırken hangi kaynağa güvenebiliriz?';
      objectsLayer.innerHTML = `
        <div class="stage-prompt">HANGİ KAYNAK DAHA GÜVENİLİR?</div>
        <div class="objects-row">
          <button class="hotspot-card source-hotspot" onclick="evaluateSource('A')">
            <h3>💻 1. KAYNAK: Kütüphane Ödünç Alma Kayıtları</h3>
            <ul>
              <li>Kitapların ödünç alınma sayıları kayıt altına alınmıştır.</li>
              <li>Kayıtların hangi döneme ait olduğu belirtilmiştir.</li>
              <li>Bilgiler kütüphanenin kayıtlarına dayanmaktadır.</li>
            </ul>
            <span class="click-pill">A) Kütüphane ödünç alma kayıtları</span>
          </button>

          <button class="hotspot-card source-hotspot" onclick="evaluateSource('B')">
            <h3>📱 2. KAYNAK: Kimin Paylaştığı Belli Olmayan İleti</h3>
            <ul>
              <li>Paylaşımı yapan kişi belli değildir.</li>
              <li>Bilginin nereden alındığı belirtilmemiştir.</li>
              <li>Bilgiyi destekleyen herhangi bir kayıt bulunmamaktadır.</li>
            </ul>
            <span class="click-pill">B) Kaynağı belirtilmeyen paylaşım</span>
          </button>
        </div>
      `;
      break;

    // SAHNE 6 – KARARIMIZI GEREKÇELENDİRELİM
    case 6:
      sceneTitleEl.textContent = 'KARARIMIZI GEREKÇELENDİRELİM';
      dialogueTextEl.textContent = 'Kaynakları inceledik ve bir seçim yaptık. Şimdi de neden bu kaynağa güvendiğimizi açıklayalım. Aşağıdaki ifadelerden hangisi kararımızı doğru biçimde anlatıyor?';
      objectsLayer.innerHTML = `
        <div class="stage-prompt">KARARIMIZI GEREKÇELENDİRELİM</div>
        <button class="choice-hotspot" onclick="evaluateReason('A')">
          💭 A) Bilginin kaynağı ve dayanağı belli olduğu için bu kaynağa güvenebiliriz.
        </button>
        <button class="choice-hotspot" onclick="evaluateReason('B')">
          💭 B) Ağ kaynaklarında yayımlanan bütün bilgiler doğru olduğu için bu kaynağa güvenebiliriz.
        </button>
      `;
      break;

    // SAHNE 7 – GÖREVİMİZİ TAMAMLADIK
    case 7:
      sceneTitleEl.textContent = 'GÖREVİMİZİ TAMAMLADIK!';
      setDuruMood('mutlu');
      dialogueTextEl.textContent = 'Harika bir iş çıkardık! Önce ilgimizi çeken kitabı seçtik. Sonra kitapla ilgili bir bilgiyi araştırdık ve farklı bilgi kaynaklarını karşılaştırdık. Son olarak kararımızı gerekçelendirdik. Unutmayalım, doğru bilgiye ulaşmak için merak etmeli, araştırmalı, karşılaştırmalı ve sorgulamalıyız. Kitap Tanıtım Günü\'nde görüşmek üzere!';
      const doneBook = selectedBook || BOOKS[0];
      objectsLayer.innerHTML = `
        <div class="stage-prompt" style="background:#dcfce7; color:#166534; border-color:#16a34a;">
          🎉 GÖREVİMİZİ TAMAMLADIK!
        </div>
        <div class="objects-row" style="align-items:center;">
          <div class="hotspot-card selected" style="cursor:default; max-width:240px;">
            <div class="book-visual" style="background:${doneBook.gradient}">
              <img src="${doneBook.img}" alt="${doneBook.title}" onerror="this.style.display='none'">
              <span class="emoji">${doneBook.emoji}</span>
            </div>
            <h3>${doneBook.title}</h3>
          </div>
          <div class="hotspot-card source-hotspot" style="cursor:default;">
            <h3>Tamamlanan Araştırma Görevleri</h3>
            <p>✅ İlgimizi çeken kitabı seçtik.</p>
            <p>✅ Bilgi kaynaklarını karşılaştırdık.</p>
            <p>✅ Kararımızı gerekçelendirdik.</p>
            <p style="margin-top:10px; font-weight:800; color:#1d4ed8;">
              MERAK EDELİM, OKUYALIM, ARAŞTIRALIM VE SORGULAYALIM.
            </p>
          </div>
        </div>
        <button class="action-btn" onclick="restartSimulation()">🔄 YENİDEN BAŞLAT</button>
      `;
      break;
  }
}

// Sahne 3: Kitap Kapaklarına Tıklama ve Büyütülmüş Tanıtım Gösterimi
function renderBooksScene() {
  const cards = BOOKS.map(book => {
    const isSelected = inspectedBookId === book.id;
    return `
      <button class="hotspot-card ${isSelected ? 'selected' : ''}" onclick="inspectBook('${book.id}')" aria-label="${book.title} kitabını incele">
        <div class="book-visual" style="background:${book.gradient}">
          <img src="${book.img}" alt="${book.title}" onerror="this.style.display='none'">
          <span class="emoji">${book.emoji}</span>
        </div>
        <h3>${book.title}</h3>
        <p style="font-size:0.84rem; color:#475569;"><strong>Konu:</strong> ${book.topic}</p>
        ${isSelected 
          ? `<div class="book-desc-popup">${book.summary}</div>` 
          : `<span class="click-pill">Tanıtımı İncele</span>`
        }
      </button>
    `;
  }).join('');

  objectsLayer.innerHTML = `
    <div class="stage-prompt">Kitapları inceleyelim ve okumak istediğimiz kitabı seçelim.</div>
    <div class="objects-row">${cards}</div>
    ${inspectedBookId ? `<button class="action-btn" onclick="confirmSelectedBook()">BU KİTABI SEÇİYORUM ✔</button>` : ''}
  `;
}

function inspectBook(id) {
  inspectedBookId = id;
  renderBooksScene();
}

function confirmSelectedBook() {
  selectedBook = BOOKS.find(b => b.id === inspectedBookId);
  setDuruMood('mutlu');
  showFeedback({
    isSuccess: true,
    badge: 'HARİKA SEÇİM!',
    message: 'Güzel bir seçim yaptık! Şimdi seçtiğimiz kitapla ilgili küçük bir araştırmaya başlayalım.',
    buttonLabel: 'ARAŞTIRMAYA BAŞLA ➔',
    onContinue: () => goToScene(4)
  });
}

// Sahne 5: Kaynak Değerlendirme
function evaluateSource(choice) {
  if (choice === 'A') {
    setDuruMood('mutlu');
    showFeedback({
      isSuccess: true,
      badge: 'DOĞRU SEÇİM!',
      message: 'Çok güzel! Kütüphanenin ödünç alma kayıtlarını seçtik. Çünkü bu kayıtların kim tarafından tutulduğu ve hangi döneme ait olduğu belli. Ayrıca bilgiler gerçek kayıtlara dayanıyor. Böylece duyduğumuz bilgiyi güvenilir bir kaynakla karşılaştırabiliyoruz.',
      buttonLabel: 'DEVAM ET ➔',
      onContinue: () => goToScene(6)
    });
  } else {
    setDuruMood('dusunen');
    showFeedback({
      isSuccess: false,
      badge: 'YENİDEN DÜŞÜNELİM!',
      message: 'Bir kez daha düşünelim. Bu paylaşımı kimin yaptığını biliyor muyuz? Bilginin nereden alındığına ilişkin bir açıklama var mı? Bir bilginin doğruluğunu anlamak için öncelikle kaynağını incelemeliyiz. Haydi, kaynakları yeniden karşılaştıralım!',
      buttonLabel: 'YENİDEN DENE'
    });
  }
}

// Sahne 6: Karar Gerekçelendirme
function evaluateReason(choice) {
  if (choice === 'A') {
    setDuruMood('mutlu');
    showFeedback({
      isSuccess: true,
      badge: 'HARİKA!',
      message: 'Harika! Doğru açıklamayı bulduk. Bir bilginin güvenilir olup olmadığını anlamak için kaynağını ve dayanaklarını incelemeliyiz. İnternette yayımlanan her bilgi doğru olmayabilir.',
      buttonLabel: 'SONUCA GİT ➔',
      onContinue: () => goToScene(7)
    });
  } else {
    setDuruMood('dusunen');
    showFeedback({
      isSuccess: false,
      badge: 'YENİDEN DÜŞÜNELİM!',
      message: 'Bir kez daha düşünelim. Ağ kaynaklarında karşılaştığımız her bilgi doğru mudur? Bir bilginin doğruluğunu anlamak için hangi özelliklerine dikkat etmeliyiz?',
      buttonLabel: 'YENİDEN DENE'
    });
  }
}

function restartSimulation() {
  inspectedBookId = null;
  selectedBook = null;
  goToScene(1);
}

// Başlangıç
window.addEventListener('DOMContentLoaded', () => goToScene(1));