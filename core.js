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
			$('<strong>').text('Zasady używania sztucznej inteligencji w pigułce:'),
			$('<br>'),
			`Zabronione jest wykorzystywanie generatywnej sztucznej inteligencji (genSI)
			do tworzenia i merytorycznego przeredagowywania tekstów
			oraz generowania wypowiedzi w dyskusjach jako własnych stanowisk.
			Ponosisz pełną odpowiedzialność za publikowane treści.
			Naruszenie tych zasad może skutkować wycofaniem edycji,
			usunięciem artykułu lub nałożeniem sankcji na osobę nadużywającą genSI.`,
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

	// VE
	addVe() {
		let notice = this.prepare();
		if (notice) {
			$('#bodyContent').prepend(notice.$element);
		}
	}
	removeVe() {
		$('#gensi-notice').remove();
	}

	// action=edit
	addSource() {
		this.addVe(); // przynajmniej chwilowo identyczne
	}

	// DiscussionTools
	addDt() {
		let $widget = $('.ext-discussiontools-ui-replyWidget .ext-discussiontools-ui-replyWidget-actionsWrapper');
		if (!$widget.length) {
			return;
		}
		let notice = this.prepare();
		if (notice) {
			$widget.append(notice.$element);
		}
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

// Dyskusje via DiscussionTools
mw.hook('ve.newTarget').add(function (target) {
	console.debug('[genSiNotice] newTarget:', target.constructor.static.name);
	if (target.constructor.static.name === 'discussionTools') {
		setTimeout(()=>genSiNotice.addDt(), 1000); // hack, ale chwilowo nie mam pamiętam jak się czeka na koniec DT...
	}
});

// </nowiki>