/**
 * ToolHQ Calculators: resize each calculator iframe to the height its page reports.
 * Only messages from https://thetoolhq.com whose source is one of our iframes are used.
 */
( function () {
	'use strict';
	var ORIGIN = 'https://thetoolhq.com';
	var MIN = 100;
	var MAX = 3000;

	window.addEventListener( 'message', function ( event ) {
		if ( event.origin !== ORIGIN || ! event.data || typeof event.data !== 'object' ) {
			return;
		}
		var height = Number( event.data.toolhqEmbedHeight );
		if ( ! isFinite( height ) || height <= 0 ) {
			return;
		}
		height = Math.min( MAX, Math.max( MIN, Math.ceil( height ) ) );

		var frames = document.querySelectorAll( 'iframe.toolhq-calculator-frame' );
		for ( var i = 0; i < frames.length; i++ ) {
			if ( frames[ i ].contentWindow === event.source ) {
				frames[ i ].style.height = height + 'px';
				break;
			}
		}
	} );
} )();
