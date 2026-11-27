
const headings = document.querySelectorAll("h2");

let japaneseVoice = null;

function loadVoices() {
    const voices = speechSynthesis.getVoices();

    japaneseVoice = voices.find(voice => 
        voice.lang === "ja-JP"
    );
}

loadVoices();

speechSynthesis.onvoiceschanged = loadVoices;

headings.forEach(function(heading) {

    heading.addEventListener("click", function() {

        const title = heading.textContent;
        const paragraph = heading.nextElementSibling;

        let explanation = "";

        if (paragraph && paragraph.tagName === "P") {
            explanation = paragraph.textContent;
        }

        const text = title + "。" + explanation;

        speechSynthesis.cancel();

        const utterance =
            new SpeechSynthesisUtterance(text);

        utterance.lang = "ja-JP";

        if (japaneseVoice) {
            utterance.voice = japaneseVoice;
        }

        utterance.rate = 0.9;

        utterance.pitch = 1.0;

        speechSynthesis.speak(utterance);
    });

});
