<?php
/**
 * Plugin Name:       ToolHQ Calculators
 * Plugin URI:        https://thetoolhq.com/embed/
 * Description:       Embed free EMI, SIP, income tax, FD, PPF and home loan calculators from ToolHQ with a shortcode or a block. No ads inside the calculators.
 * Version:           1.0.0
 * Requires at least: 6.0
 * Requires PHP:      7.4
 * Author:            ToolHQ
 * Author URI:        https://thetoolhq.com
 * License:           GPLv2 or later
 * License URI:       https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain:       toolhq-calculators
 *
 * @package ToolHQ_Calculators
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'TOOLHQ_CALCULATORS_VERSION', '1.0.0' );
define( 'TOOLHQ_CALCULATORS_URL', plugin_dir_url( __FILE__ ) );
define( 'TOOLHQ_CALCULATORS_BASE', 'https://thetoolhq.com' );
define( 'TOOLHQ_CALCULATORS_OPTION', 'toolhq_calculators_show_credit' );
define( 'TOOLHQ_CALCULATORS_MIN_HEIGHT', 200 );
define( 'TOOLHQ_CALCULATORS_MAX_HEIGHT', 2000 );

/**
 * Calculators that can be embedded, keyed by short type.
 *
 * Each entry: slug (path on thetoolhq.com), name (shown in titles and the optional credit),
 * height (default iframe height in pixels).
 *
 * @return array<string, array{slug: string, name: string, height: int}>
 */
function toolhq_calculators_tools() {
	return array(
		'emi'        => array(
			'slug'   => 'emi-calculator',
			'name'   => __( 'EMI calculator', 'toolhq-calculators' ),
			'height' => 480,
		),
		'sip'        => array(
			'slug'   => 'sip-calculator',
			'name'   => __( 'SIP calculator', 'toolhq-calculators' ),
			'height' => 545,
		),
		'income-tax' => array(
			'slug'   => 'income-tax-calculator',
			'name'   => __( 'Income tax calculator', 'toolhq-calculators' ),
			'height' => 450,
		),
		'fd'         => array(
			'slug'   => 'fd-calculator',
			'name'   => __( 'FD calculator', 'toolhq-calculators' ),
			'height' => 410,
		),
		'ppf'        => array(
			'slug'   => 'ppf-calculator',
			'name'   => __( 'PPF calculator', 'toolhq-calculators' ),
			'height' => 480,
		),
		'home-loan'  => array(
			'slug'   => 'home-loan-calculator',
			'name'   => __( 'Home loan EMI calculator', 'toolhq-calculators' ),
			'height' => 545,
		),
	);
}

/**
 * Resolve a user-supplied type (alias such as "emi" or full slug such as "emi-calculator").
 *
 * @param string $type Raw type.
 * @return string Short type key, or '' if unknown.
 */
function toolhq_calculators_resolve_type( $type ) {
	$type  = str_replace( '_', '-', sanitize_key( (string) $type ) );
	$tools = toolhq_calculators_tools();

	if ( isset( $tools[ $type ] ) ) {
		return $type;
	}
	foreach ( $tools as $key => $tool ) {
		if ( $tool['slug'] === $type ) {
			return $key;
		}
	}
	return '';
}

/**
 * Sanitize a height value. Empty or zero means "use the calculator's default".
 *
 * @param mixed $height  Raw height.
 * @param int   $default Default height for the calculator.
 * @return int
 */
function toolhq_calculators_sanitize_height( $height, $default ) {
	$height = absint( $height );
	if ( 0 === $height ) {
		return (int) $default;
	}
	return max( TOOLHQ_CALCULATORS_MIN_HEIGHT, min( TOOLHQ_CALCULATORS_MAX_HEIGHT, $height ) );
}

/**
 * Register the front-end autosize script and the block editor script.
 */
function toolhq_calculators_register_assets() {
	wp_register_script(
		'toolhq-calculators-autosize',
		TOOLHQ_CALCULATORS_URL . 'assets/autosize.js',
		array(),
		TOOLHQ_CALCULATORS_VERSION,
		true
	);

	wp_register_script(
		'toolhq-calculators-block',
		TOOLHQ_CALCULATORS_URL . 'assets/block.js',
		array( 'wp-blocks', 'wp-element', 'wp-components', 'wp-block-editor', 'wp-i18n' ),
		TOOLHQ_CALCULATORS_VERSION,
		true
	);

	$editor_tools = array();
	foreach ( toolhq_calculators_tools() as $key => $tool ) {
		$editor_tools[] = array(
			'value'  => $key,
			'label'  => $tool['name'],
			'height' => $tool['height'],
			'url'    => TOOLHQ_CALCULATORS_BASE . '/embed/' . $tool['slug'] . '/',
		);
	}
	wp_add_inline_script(
		'toolhq-calculators-block',
		'window.toolhqCalculators = ' . wp_json_encode(
			array(
				'tools'     => $editor_tools,
				'minHeight' => TOOLHQ_CALCULATORS_MIN_HEIGHT,
				'maxHeight' => TOOLHQ_CALCULATORS_MAX_HEIGHT,
			)
		) . ';',
		'before'
	);
	wp_set_script_translations( 'toolhq-calculators-block', 'toolhq-calculators' );
}
add_action( 'init', 'toolhq_calculators_register_assets' );

/**
 * Build the calculator markup. Enqueues the autosize script only when a calculator is rendered.
 *
 * @param string $type   Calculator type (alias or slug).
 * @param mixed  $height Optional height in pixels.
 * @return string HTML.
 */
function toolhq_calculators_render( $type, $height = 0 ) {
	$key = toolhq_calculators_resolve_type( $type );

	if ( '' === $key ) {
		if ( current_user_can( 'edit_posts' ) ) {
			return '<p class="toolhq-calculator-notice"><strong>' . esc_html__( 'ToolHQ Calculators:', 'toolhq-calculators' ) . '</strong> '
				. sprintf(
					/* translators: 1: the unknown calculator type, 2: list of valid types. */
					esc_html__( 'Unknown calculator type "%1$s". Use one of: %2$s. (Only editors see this message.)', 'toolhq-calculators' ),
					esc_html( (string) $type ),
					esc_html( implode( ', ', array_keys( toolhq_calculators_tools() ) ) )
				)
				. '</p>';
		}
		return '';
	}

	$tools  = toolhq_calculators_tools();
	$tool   = $tools[ $key ];
	$height = toolhq_calculators_sanitize_height( $height, $tool['height'] );
	$src    = TOOLHQ_CALCULATORS_BASE . '/embed/' . $tool['slug'] . '/';

	wp_enqueue_script( 'toolhq-calculators-autosize' );

	$html = sprintf(
		'<iframe class="toolhq-calculator-frame" src="%1$s" width="100%%" height="%2$d" style="border:0;width:100%%;max-width:600px;display:block" loading="lazy" title="%3$s"></iframe>',
		esc_url( $src ),
		(int) $height,
		esc_attr( $tool['name'] )
	);

	if ( get_option( TOOLHQ_CALCULATORS_OPTION, false ) ) {
		$html .= '<p class="toolhq-credit" style="font-size:12px">'
			. sprintf(
				/* translators: 1: calculator name, 2: link to ToolHQ. */
				esc_html__( '%1$s by %2$s', 'toolhq-calculators' ),
				esc_html( $tool['name'] ),
				'<a href="' . esc_url( TOOLHQ_CALCULATORS_BASE . '/' . $tool['slug'] . '/' ) . '">ToolHQ</a>'
			)
			. '</p>';
	}

	return $html;
}

/**
 * Shortcode: [toolhq_calculator type="emi" height=""].
 *
 * @param array|string $atts Shortcode attributes.
 * @return string
 */
function toolhq_calculators_shortcode( $atts ) {
	$atts = shortcode_atts(
		array(
			'type'   => 'emi',
			'height' => '',
		),
		$atts,
		'toolhq_calculator'
	);

	$html = toolhq_calculators_render( $atts['type'], $atts['height'] );
	return '' === $html ? '' : '<div class="toolhq-calculator">' . $html . '</div>';
}
add_shortcode( 'toolhq_calculator', 'toolhq_calculators_shortcode' );

/**
 * Register the dynamic block (no build step; server-side render).
 */
function toolhq_calculators_register_block() {
	register_block_type(
		'toolhq-calculators/calculator',
		array(
			'api_version'     => 3,
			'title'           => __( 'ToolHQ Calculator', 'toolhq-calculators' ),
			'description'     => __( 'Embed a free EMI, SIP, income tax, FD, PPF or home loan calculator.', 'toolhq-calculators' ),
			'category'        => 'embed',
			'icon'            => 'calculator',
			'keywords'        => array( 'calculator', 'emi', 'sip', 'tax', 'loan' ),
			'textdomain'      => 'toolhq-calculators',
			'editor_script'   => 'toolhq-calculators-block',
			'supports'        => array(
				'html' => false,
			),
			'attributes'      => array(
				'type'   => array(
					'type'    => 'string',
					'default' => 'emi',
				),
				'height' => array(
					'type'    => 'number',
					'default' => 0,
				),
			),
			'render_callback' => 'toolhq_calculators_render_block',
		)
	);
}
add_action( 'init', 'toolhq_calculators_register_block', 20 );

/**
 * Server-side render callback for the block.
 *
 * @param array $attributes Block attributes.
 * @return string
 */
function toolhq_calculators_render_block( $attributes ) {
	$type   = isset( $attributes['type'] ) ? $attributes['type'] : 'emi';
	$height = isset( $attributes['height'] ) ? $attributes['height'] : 0;
	$html   = toolhq_calculators_render( $type, $height );

	if ( '' === $html ) {
		return '';
	}
	return '<div ' . get_block_wrapper_attributes( array( 'class' => 'toolhq-calculator' ) ) . '>' . $html . '</div>';
}

/**
 * Register the single setting.
 */
function toolhq_calculators_register_settings() {
	register_setting(
		'toolhq_calculators',
		TOOLHQ_CALCULATORS_OPTION,
		array(
			'type'              => 'boolean',
			'description'       => __( 'Show a credit link under each calculator.', 'toolhq-calculators' ),
			'sanitize_callback' => 'toolhq_calculators_sanitize_checkbox',
			'default'           => false,
			'show_in_rest'      => false,
		)
	);

	add_settings_section(
		'toolhq_calculators_main',
		__( 'Display', 'toolhq-calculators' ),
		'__return_false',
		'toolhq-calculators'
	);

	add_settings_field(
		TOOLHQ_CALCULATORS_OPTION,
		__( 'Credit link', 'toolhq-calculators' ),
		'toolhq_calculators_credit_field',
		'toolhq-calculators',
		'toolhq_calculators_main',
		array( 'label_for' => TOOLHQ_CALCULATORS_OPTION )
	);
}
add_action( 'admin_init', 'toolhq_calculators_register_settings' );

/**
 * Sanitize the checkbox value to a strict boolean.
 *
 * @param mixed $value Submitted value.
 * @return bool
 */
function toolhq_calculators_sanitize_checkbox( $value ) {
	return ! empty( $value ) && '0' !== $value;
}

/**
 * Render the credit-link checkbox.
 */
function toolhq_calculators_credit_field() {
	$checked = (bool) get_option( TOOLHQ_CALCULATORS_OPTION, false );
	printf(
		'<label><input type="checkbox" id="%1$s" name="%1$s" value="1" %2$s> %3$s</label><p class="description">%4$s</p>',
		esc_attr( TOOLHQ_CALCULATORS_OPTION ),
		checked( $checked, true, false ),
		esc_html__( 'Show a small "Calculator by ToolHQ" credit link under each calculator', 'toolhq-calculators' ),
		esc_html__( 'Off by default. When on, a line such as "EMI calculator by ToolHQ" with a link to the full calculator appears below each embedded calculator.', 'toolhq-calculators' )
	);
}

/**
 * Add the settings page under Settings.
 */
function toolhq_calculators_add_settings_page() {
	add_options_page(
		__( 'ToolHQ Calculators', 'toolhq-calculators' ),
		__( 'ToolHQ Calculators', 'toolhq-calculators' ),
		'manage_options',
		'toolhq-calculators',
		'toolhq_calculators_settings_page'
	);
}
add_action( 'admin_menu', 'toolhq_calculators_add_settings_page' );

/**
 * Settings page output. settings_fields() prints the nonce that options.php verifies.
 */
function toolhq_calculators_settings_page() {
	if ( ! current_user_can( 'manage_options' ) ) {
		return;
	}
	?>
	<div class="wrap">
		<h1><?php echo esc_html( get_admin_page_title() ); ?></h1>
		<form action="options.php" method="post">
			<?php
			settings_fields( 'toolhq_calculators' );
			do_settings_sections( 'toolhq-calculators' );
			submit_button();
			?>
		</form>

		<h2><?php esc_html_e( 'How to add a calculator', 'toolhq-calculators' ); ?></h2>
		<p><?php esc_html_e( 'In the block editor, add the "ToolHQ Calculator" block. Anywhere shortcodes work, use:', 'toolhq-calculators' ); ?></p>
		<p><code>[toolhq_calculator type="emi"]</code> &nbsp; <code>[toolhq_calculator type="sip" height="600"]</code></p>
		<table class="widefat striped" style="max-width:600px">
			<thead>
				<tr>
					<th><?php esc_html_e( 'type', 'toolhq-calculators' ); ?></th>
					<th><?php esc_html_e( 'Calculator', 'toolhq-calculators' ); ?></th>
					<th><?php esc_html_e( 'Default height', 'toolhq-calculators' ); ?></th>
				</tr>
			</thead>
			<tbody>
				<?php foreach ( toolhq_calculators_tools() as $key => $tool ) : ?>
					<tr>
						<td><code><?php echo esc_html( $key ); ?></code></td>
						<td><?php echo esc_html( $tool['name'] ); ?></td>
						<td><?php echo esc_html( $tool['height'] . 'px' ); ?></td>
					</tr>
				<?php endforeach; ?>
			</tbody>
		</table>
		<p class="description">
			<?php
			printf(
				/* translators: 1: minimum height, 2: maximum height. */
				esc_html__( 'Height is optional (%1$d to %2$d pixels). The calculators also resize themselves to fit their content.', 'toolhq-calculators' ),
				(int) TOOLHQ_CALCULATORS_MIN_HEIGHT,
				(int) TOOLHQ_CALCULATORS_MAX_HEIGHT
			);
			?>
		</p>
	</div>
	<?php
}

/**
 * Add a "Settings" link on the Plugins screen.
 *
 * @param string[] $links Existing action links.
 * @return string[]
 */
function toolhq_calculators_action_links( $links ) {
	$url = admin_url( 'options-general.php?page=toolhq-calculators' );
	array_unshift( $links, '<a href="' . esc_url( $url ) . '">' . esc_html__( 'Settings', 'toolhq-calculators' ) . '</a>' );
	return $links;
}
add_filter( 'plugin_action_links_' . plugin_basename( __FILE__ ), 'toolhq_calculators_action_links' );
