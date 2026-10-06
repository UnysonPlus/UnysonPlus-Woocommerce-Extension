/**
 * Account dropdown — click to toggle (hover handled by CSS).
 */
( function () {
	function bind( scope ) {
		var nodes = ( scope || document ).querySelectorAll( '.upwc-account[data-trigger="click"]' );
		for ( var i = 0; i < nodes.length; i++ ) {
			( function ( el ) {
				var toggle = el.querySelector( '.upwc-account__toggle' );
				if ( ! toggle || el.__upwcAccountReady ) { return; }
				el.__upwcAccountReady = true;
				toggle.addEventListener( 'click', function ( e ) {
					e.preventDefault();
					var open = el.classList.toggle( 'is-open' );
					toggle.setAttribute( 'aria-expanded', open ? 'true' : 'false' );
				} );
			} )( nodes[ i ] );
		}
	}

	function init() {
		bind();
		document.addEventListener( 'click', function ( e ) {
			var open = document.querySelectorAll( '.upwc-account.is-open' );
			for ( var j = 0; j < open.length; j++ ) {
				if ( ! open[ j ].contains( e.target ) ) {
					open[ j ].classList.remove( 'is-open' );
					var t = open[ j ].querySelector( '.upwc-account__toggle' );
					if ( t ) { t.setAttribute( 'aria-expanded', 'false' ); }
				}
			}
		} );
	}
	if ( document.readyState !== 'loading' ) { init(); } else { document.addEventListener( 'DOMContentLoaded', init ); }

	/* Re-init hook for surfaces that insert this element's markup after page load (the
	   block editor's preview, the Elementor editor's re-renders): they call every
	   window.fwShortcodeInit entry with the document or element holding the new markup.
	   The per-element binding skips what it has already wired, so repeated calls are safe;
	   the document-wide listeners are added once, on load. */
	window.fwShortcodeInit = window.fwShortcodeInit || [];
	window.fwShortcodeInit.push( bind );
} )();
