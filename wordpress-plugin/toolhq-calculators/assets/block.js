/**
 * ToolHQ Calculator block (editor side). No build step: plain wp.element.createElement.
 * The front end is rendered in PHP (toolhq_calculators_render_block).
 */
( function ( blocks, element, components, blockEditor, i18n ) {
	'use strict';
	var el = element.createElement;
	var __ = i18n.__;
	var data = window.toolhqCalculators || { tools: [], minHeight: 200, maxHeight: 2000 };

	function findTool( value ) {
		for ( var i = 0; i < data.tools.length; i++ ) {
			if ( data.tools[ i ].value === value ) {
				return data.tools[ i ];
			}
		}
		return null;
	}

	blocks.registerBlockType( 'toolhq-calculators/calculator', {
		apiVersion: 3,
		title: __( 'ToolHQ Calculator', 'toolhq-calculators' ),
		icon: 'calculator',
		category: 'embed',
		attributes: {
			type: { type: 'string', default: 'emi' },
			height: { type: 'number', default: 0 },
		},
		edit: function ( props ) {
			var attrs = props.attributes;
			var tool = findTool( attrs.type ) || data.tools[ 0 ];
			var blockProps = blockEditor.useBlockProps();

			var controls = [
				el( components.SelectControl, {
					key: 'type',
					label: __( 'Calculator', 'toolhq-calculators' ),
					value: tool ? tool.value : attrs.type,
					options: data.tools.map( function ( t ) {
						return { value: t.value, label: t.label };
					} ),
					onChange: function ( value ) {
						props.setAttributes( { type: value } );
					},
				} ),
				el( components.TextControl, {
					key: 'height',
					type: 'number',
					label: __( 'Height in pixels (optional)', 'toolhq-calculators' ),
					help: tool
						? __( 'Leave empty for the default:', 'toolhq-calculators' ) + ' ' + tool.height + 'px'
						: '',
					min: data.minHeight,
					max: data.maxHeight,
					value: attrs.height ? String( attrs.height ) : '',
					onChange: function ( value ) {
						var n = parseInt( value, 10 );
						props.setAttributes( { height: isFinite( n ) && n > 0 ? n : 0 } );
					},
				} ),
			];

			var preview = tool
				? el( 'iframe', {
						key: 'preview',
						src: tool.url,
						title: tool.label,
						height: attrs.height || tool.height,
						loading: 'lazy',
						tabIndex: -1,
						style: { border: 0, width: '100%', maxWidth: '600px', display: 'block', pointerEvents: 'none' },
				  } )
				: null;

			return el(
				'div',
				blockProps,
				el( blockEditor.InspectorControls, { key: 'inspector' },
					el( components.PanelBody, { title: __( 'Calculator settings', 'toolhq-calculators' ) }, controls )
				),
				el( components.Placeholder, {
					key: 'placeholder',
					icon: 'calculator',
					label: __( 'ToolHQ Calculator', 'toolhq-calculators' ),
					instructions: __( 'Choose a calculator. Visitors can use it on the published page.', 'toolhq-calculators' ),
				}, controls ),
				preview
			);
		},
		save: function () {
			return null;
		},
	} );
} )( window.wp.blocks, window.wp.element, window.wp.components, window.wp.blockEditor, window.wp.i18n );
