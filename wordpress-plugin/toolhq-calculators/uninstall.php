<?php
/**
 * Remove the plugin's option when the plugin is deleted.
 *
 * @package ToolHQ_Calculators
 */

if ( ! defined( 'WP_UNINSTALL_PLUGIN' ) ) {
	exit;
}

if ( is_multisite() ) {
	foreach ( get_sites( array( 'fields' => 'ids', 'number' => 0 ) ) as $toolhq_site_id ) {
		switch_to_blog( $toolhq_site_id );
		delete_option( 'toolhq_calculators_show_credit' );
		restore_current_blog();
	}
} else {
	delete_option( 'toolhq_calculators_show_credit' );
}
