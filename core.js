/* global OO */
/**
	Zasady używania genSI

	Autorzy/rki:
	* [[:pl:User:Nux|Maciej Nux Jaros]]

<nowiki>
**/
class GenSiNotice {
	prepare() {
		if ($('#gensi-notice').length) {
			return false;
		}

		let $message = $('<div>').append(
			$('<strong>').text('Zasady używania genSI w pigułce:'),
			$('<br>'),
			'Zabronione jest wykorzystywanie SI do tworzenia i merytorycznego przeredagowywania tekstów oraz generowania wypowiedzi w dyskusjach jako własnych stanowisk. Ponosisz pełną odpowiedzialność za publikowane treści. Naruszenie zasad może skutkować wycofaniem edycji, usunięciem artykułu lub sankcjami wobec użytkownika.',
			$('<br>'),
			'Więcej: ',
			$('<a>').attr('href', mw.util.getUrl('WP:GenSI')).text('WP:GenSI')
		);

		let notice = new OO.ui.MessageWidget({
			id: 'gensi-notice',
			type: 'warning',
			label: $message
		});

		return notice;
	}
	addVe() {
		let notice = this.prepare();
		if (notice) {
			$('#bodyContent').prepend(notice.$element);
		}
	}
	removeVe() {
		$('#gensi-notice').remove();
	}
	addSource() {
		this.addVe(); // przynajmniej chwilowo identyczne
	}	
}

const genSiNotice = new GenSiNotice();

// VE
mw.hook('ve.activationComplete').add(function () {
	genSiNotice.addVe();
});
mw.hook('ve.deactivationComplete').add(function () {
	genSiNotice.removeVe();
});

// Edytor kodu
if (
	mw.config.get('wgPageContentModel') === 'wikitext'
	&&
	['edit'].includes(mw.config.get('wgAction'))
) {
	$(function () {
		genSiNotice.addSource();
	});
}

// </nowiki>