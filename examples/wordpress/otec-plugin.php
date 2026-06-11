<?php
/**
 * Plugin Name: OTEC Experience Classification
 * Plugin URI: https://www.aeriva.io/otec
 * Description: Add OTEC experience classifications to your hotel listings
 * Version: 0.1.0
 * Author: Aeriva
 * License: MIT
 */

if (!defined('ABSPATH')) {
    exit; // Exit if accessed directly
}

define('OTEC_PLUGIN_DIR', plugin_dir_path(__FILE__));
define('OTEC_PLUGIN_URL', plugin_dir_url(__FILE__));

// Add meta box to hotel post type
add_action('add_meta_boxes', 'otec_add_meta_boxes');

function otec_add_meta_boxes() {
    add_meta_box(
        'otec_experiences',
        'OTEC Experiences',
        'otec_meta_box_callback',
        'post',
        'normal',
        'high'
    );
}

function otec_meta_box_callback($post) {
    $experiences = get_post_meta($post->ID, '_otec_experiences', true);
    $experiences = is_array($experiences) ? $experiences : [];
    
    $categories = array(
        'wellness' => array('spa', 'wellness_retreat', 'yoga_retreat', 'thermal_bath'),
        'adventure' => array('hiking', 'mountaineering', 'water_sports', 'extreme_sports'),
        'culture' => array('archaeological_tour', 'museum_visit', 'cultural_festival', 'historical_site'),
        'nature' => array('nature_walk', 'wildlife_safari', 'bird_watching', 'botanical_garden'),
        'romance' => array('romantic_getaway', 'couples_spa', 'sunset_experience', 'wine_tasting'),
        'culinary' => array('food_tour', 'cooking_class', 'farm_to_table'),
        'family' => array('family_resort', 'theme_park', 'beach_resort', 'kids_activities'),
        'nightlife' => array('nightclub', 'karaoke', 'bar_lounge', 'live_music')
    );
    
    wp_nonce_field('otec_save_meta_box_data', 'otec_meta_box_nonce');
    
    echo '<div style="padding: 10px;">';
    foreach ($categories as $category => $items) {
        echo '<div style="margin-bottom: 15px;"><strong>' . ucfirst($category) . '</strong><br>';
        foreach ($items as $exp) {
            $checked = in_array($exp, $experiences) ? 'checked' : '';
            echo '<label><input type="checkbox" name="otec_experiences[]" value="' . $exp . '" ' . $checked . '> ' . ucwords(str_replace('_', ' ', $exp)) . '</label><br>';
        }
        echo '</div>';
    }
    echo '</div>';
}

// Save meta box data
add_action('save_post', 'otec_save_meta_box_data');

function otec_save_meta_box_data($post_id) {
    if (!isset($_POST['otec_meta_box_nonce'])) return;
    if (!wp_verify_nonce($_POST['otec_meta_box_nonce'], 'otec_save_meta_box_data')) return;
    if (!current_user_can('edit_post', $post_id)) return;
    
    $experiences = isset($_POST['otec_experiences']) ? array_map('sanitize_text_field', $_POST['otec_experiences']) : array();
    update_post_meta($post_id, '_otec_experiences', $experiences);
}

// Display OTEC experiences on frontend
add_filter('the_content', 'otec_display_experiences');

function otec_display_experiences($content) {
    if (is_singular('post') && in_the_loop() && is_main_query()) {
        $experiences = get_post_meta(get_the_ID(), '_otec_experiences', true);
        if (is_array($experiences) && !empty($experiences)) {
            $html = '<div class="otec-experiences" style="margin-top: 20px; padding: 15px; background: #f5f5f5; border-left: 4px solid #1976d2;">';
            $html .= '<h3>Travel Experiences (OTEC)</h3>';
            $html .= '<ul>';
            foreach ($experiences as $exp) {
                $html .= '<li>' . ucwords(str_replace('_', ' ', $exp)) . '</li>';
            }
            $html .= '</ul>';
            $html .= '</div>';
            $content .= $html;
        }
    }
    return $content;
}

// Add shortcode to display experiences
add_shortcode('otec_experiences', 'otec_shortcode');

function otec_shortcode($atts) {
    $atts = shortcode_atts(array('post_id' => get_the_ID()), $atts);
    $experiences = get_post_meta($atts['post_id'], '_otec_experiences', true);
    
    if (is_array($experiences) && !empty($experiences)) {
        $html = '<div class="otec-shortcode"><h4>Experiences:</h4><ul>';
        foreach ($experiences as $exp) {
            $html .= '<li>' . ucwords(str_replace('_', ' ', $exp)) . '</li>';
        }
        $html .= '</ul></div>';
        return $html;
    }
    return '<p>No experiences defined.</p>';
}
?>
