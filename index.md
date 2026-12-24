---
layout: page
namespace: home
permalink: /
title: Home
---

<!-- ======= Hero Section ======= -->
<section id="intro" class="hero-section">
    <div class="hero-background"></div>
    <div class="hero-circles">
        <div class="circle circle-1"></div>
        <div class="circle circle-2"></div>
        <div class="circle circle-3"></div>
    </div>
    <div class="container hero-content" data-aos="fade-up">
        <div class="row align-items-center">
            <div class="col-lg-6 intro-info" data-aos="zoom-in" data-aos-delay="100">
                <h1 class="hero-title">{% t hero.title %} <span class="highlight">{% t hero.highlight %}</span></h1>
                <p class="hero-subtitle">{% t hero.subtitle %}</p>
                <div class="hero-cta-wrapper">
                    <div class="hero-cta">
                        <a href="https://www.zigna.app/signup" class="btn-get-started">{% t hero.get_started %}</a>
                        <a href="{% t whatsapp.url %}" target="_blank" rel="noopener noreferrer" class="btn-whatsapp-hero" aria-label="{% t whatsapp.cta_hero %}">
                            <i class="fa fa-whatsapp"></i>
                            <span>{% t whatsapp.cta_hero %}</span>
                            <span class="badge-free">{% t whatsapp.hero_badge %}</span>
                        </a>
                    </div>
                    <div class="hero-signin-prompt">
                        <span>{% t hero.already_account %}</span>
                        <a href="https://www.zigna.app/login" class="hero-signin-link">{% t hero.sign_in %} <i class="fa fa-angle-right"></i></a>
                    </div>
                </div>
            </div>
            <div class="col-lg-6 intro-img" data-aos="zoom-out" data-aos-delay="200">
                <img src="{{ site.baseurl_root }}/assets/img/hero-ai.png" alt="{% t hero.alt_tutor %}" class="img-fluid floating_animation">
            </div>
        </div>
    </div>
</section><!-- End Hero Section -->

<main id="main">
    <!-- ======= Features Section ======= -->
    <section id="features" class="features-section">
        <div class="container" data-aos="fade-up">
            <header class="section-header">
                <h2>{% t features.title %}</h2>
                <p>{% t features.subtitle %}</p>
            </header>
            <div class="row features-grid">
                <div class="col-lg-4 col-md-6 mb-4" data-aos="fade-up" data-aos-delay="100">
                    <div class="feature-card">
                        <div class="feature-icon">
                            <i class="fa fa-line-chart"></i>
                        </div>
                        <h3>{% t features.signal.title %}</h3>
                        <p>{% t features.signal.text %}</p>
                    </div>
                </div>
                <div class="col-lg-4 col-md-6 mb-4" data-aos="fade-up" data-aos-delay="200">
                    <div class="feature-card">
                        <div class="feature-icon">
                            <i class="fa fa-globe"></i>
                        </div>
                        <h3>{% t features.intelligence.title %}</h3>
                        <p>{% t features.intelligence.text %}</p>
                    </div>
                </div>
                <div class="col-lg-4 col-md-6 mb-4" data-aos="fade-up" data-aos-delay="100">
                    <div class="feature-card">
                        <div class="feature-icon">
                            <i class="fa fa-shield"></i>
                        </div>
                        <h3>{% t features.discipline.title %}</h3>
                        <p>{% t features.discipline.text %}</p>
                    </div>
                </div>
                <div class="col-lg-4 col-md-6 mb-4" data-aos="fade-up" data-aos-delay="300">
                    <div class="feature-card">
                        <div class="feature-icon">
                            <i class="fa fa-sliders"></i>
                        </div>
                        <h3>{% t features.execution.title %}</h3>
                        <p>{% t features.execution.text %}</p>
                    </div>
                </div>
                <div class="col-lg-4 col-md-6 mb-4" data-aos="fade-up" data-aos-delay="200">
                    <div class="feature-card">
                        <div class="feature-icon">
                            <i class="fa fa-bell"></i>
                        </div>
                        <h3>{% t features.alerts.title %}</h3>
                        <p>{% t features.alerts.text %}</p>
                    </div>
                </div>
                <div class="col-lg-4 col-md-6 mb-4" data-aos="fade-up" data-aos-delay="300">
                    <div class="feature-card">
                        <div class="feature-icon">
                            <i class="fa fa-whatsapp"></i>
                        </div>
                        <h3>{% t features.multiasset.title %}</h3>
                        <p>{% t features.multiasset.text %}</p>
                    </div>
                </div>
            </div>
        </div>
    </section><!-- End Features Section -->

    <!-- ======= WhatsApp Showcase Section ======= -->
    <section id="whatsapp-showcase" class="whatsapp-showcase-section">
        <div class="container" data-aos="fade-up">
            <header class="section-header">
                <h2>{% t whatsapp.feature_title %}</h2>
                <p>{% t whatsapp.feature_subtitle %}</p>
            </header>

            <div class="whatsapp-showcase-wrapper">
                <div class="row align-items-center">
                    <!-- WhatsApp Mobile Mockup -->
                    <div class="col-lg-6 mb-5 mb-lg-0" data-aos="fade-right" data-aos-delay="100">
                        <div class="whatsapp-phone-glow-wrapper">
                            <div class="whatsapp-phone-frame">
                                <div class="whatsapp-phone-header">
                                <div class="wa-contact-info">
                                    <div class="wa-avatar">
                                        <img src="{{ site.baseurl_root }}/assets/img/favicon.png" alt="Max AI" width="38" height="38">
                                        <span class="wa-avatar-status"></span>
                                    </div>
                                    <div class="wa-contact-meta">
                                        <h4>{% t whatsapp.chat_preview_sender %}</h4>
                                        <p><span class="wa-online-pulse"></span> {% t whatsapp.chat_preview_status %}</p>
                                    </div>
                                </div>
                                <div class="wa-header-actions">
                                    <i class="fa fa-phone"></i>
                                    <i class="fa fa-video-camera"></i>
                                    <i class="fa fa-ellipsis-v"></i>
                                </div>
                            </div>

                            <div class="whatsapp-chat-body">
                                <div class="wa-message-date">
                                    <span>{% t whatsapp.chat_preview_time %}</span>
                                </div>

                                <!-- User Outgoing Message -->
                                <div class="wa-message wa-msg-out">
                                    <p>{% t whatsapp.chat_preview_user %}</p>
                                    <div class="wa-msg-meta">
                                        <span>{% t whatsapp.chat_preview_user_time %}</span>
                                        <i class="fa fa-check-circle wa-read-check"></i>
                                    </div>
                                </div>

                                <!-- Bot Incoming Message -->
                                <div class="wa-message wa-msg-in">
                                    <div class="wa-msg-badge">{% t whatsapp.chat_tag_analysis %}</div>
                                    <h5>{% t whatsapp.chat_preview_bot_title %}</h5>
                                    <p>{% t whatsapp.chat_preview_bot_text %}</p>
                                    <ul class="wa-msg-levels">
                                        <li><strong>{% t whatsapp.chat_preview_bot_res %}</strong> $228.00</li>
                                        <li><strong>{% t whatsapp.chat_preview_bot_sup %}</strong> $221.80</li>
                                        <li><strong>{% t whatsapp.chat_preview_bot_bias %}</strong> <span class="wa-bias-tag">{% t whatsapp.chat_preview_bot_bias_val %}</span></li>
                                    </ul>
                                    <div class="wa-msg-meta">
                                        <span>{% t whatsapp.chat_preview_bot_time %}</span>
                                    </div>
                                </div>

                                <!-- Interactive Action Chips -->
                                <div class="wa-action-chips">
                                    <a href="{% t whatsapp.url %}" target="_blank" rel="noopener noreferrer" class="wa-chip">{% t whatsapp.chat_tag_analysis %}</a>
                                    <a href="{% t whatsapp.url %}" target="_blank" rel="noopener noreferrer" class="wa-chip">{% t whatsapp.chat_tag_brief %}</a>
                                    <a href="{% t whatsapp.url %}" target="_blank" rel="noopener noreferrer" class="wa-chip">{% t whatsapp.chat_tag_alarm %}</a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Value Proposition & QR Code Access -->
                    <div class="col-lg-6" data-aos="fade-left" data-aos-delay="200">
                        <div class="whatsapp-info-panel">
                            <p class="wa-hero-description">{% t whatsapp.feature_desc %}</p>

                            <div class="wa-benefits-list">
                                <div class="wa-benefit-item">
                                    <div class="wa-benefit-icon">
                                        <i class="fa fa-bolt"></i>
                                    </div>
                                    <div class="wa-benefit-text">
                                        <h4>{% t whatsapp.benefit_1_title %}</h4>
                                        <p>{% t whatsapp.benefit_1_desc %}</p>
                                    </div>
                                </div>
                                <div class="wa-benefit-item">
                                    <div class="wa-benefit-icon">
                                        <i class="fa fa-line-chart"></i>
                                    </div>
                                    <div class="wa-benefit-text">
                                        <h4>{% t whatsapp.benefit_2_title %}</h4>
                                        <p>{% t whatsapp.benefit_2_desc %}</p>
                                    </div>
                                </div>
                                <div class="wa-benefit-item">
                                    <div class="wa-benefit-icon">
                                        <i class="fa fa-shield"></i>
                                    </div>
                                    <div class="wa-benefit-text">
                                        <h4>{% t whatsapp.benefit_3_title %}</h4>
                                        <p>{% t whatsapp.benefit_3_desc %}</p>
                                    </div>
                                </div>
                            </div>

                            <div class="whatsapp-access-box">
                                <div class="row align-items-center">
                                    <div class="col-md-5 text-center mb-4 mb-md-0 d-none d-md-block">
                                        <div class="whatsapp-qr-card">
                                            <img src="{{ site.baseurl_root }}/assets/img/qr-whatsapp.svg" alt="WhatsApp QR Code" class="img-fluid wa-qr-img" width="135" height="135">
                                            <span class="wa-qr-label">{% t whatsapp.scan_qr_hint %}</span>
                                        </div>
                                    </div>
                                    <div class="col-md-7">
                                        <div class="wa-cta-box">
                                            <h4 class="d-none d-md-block">{% t whatsapp.scan_qr %}</h4>
                                            <h4 class="d-md-none">{% t whatsapp.mobile_cta_title %}</h4>
                                            <a href="{% t whatsapp.url %}" target="_blank" rel="noopener noreferrer" class="btn-whatsapp-cta" aria-label="{% t whatsapp.open_chat %}">
                                                <i class="fa fa-whatsapp"></i>
                                                <span>{% t whatsapp.open_chat %}</span>
                                            </a>
                                            <p class="wa-cta-trust-note">{% t whatsapp.mobile_cta_note %}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section><!-- End WhatsApp Showcase Section -->
    <!-- ======= How It Works Section ======= -->
    <section id="how-it-works" class="how-it-works-section">
        <div class="container" data-aos="fade-up">
            <header class="section-header">
                <h2>{% t how.title %}</h2>
                <p>{% t how.subtitle %}</p>
            </header>
            <div class="row">
                <div class="col-lg-4 text-center" data-aos="fade-up" data-aos-delay="100">
                    <div class="step-card">
                        <div class="step-number">1</div>
                        <h3>{% t how.step1.title %}</h3>
                        <p>{% t how.step1.text %}</p>
                    </div>
                </div>
                <div class="col-lg-4 text-center" data-aos="fade-up" data-aos-delay="200">
                    <div class="step-card">
                        <div class="step-number">2</div>
                        <h3>{% t how.step2.title %}</h3>
                        <p>{% t how.step2.text %}</p>
                    </div>
                </div>
                <div class="col-lg-4 text-center" data-aos="fade-up" data-aos-delay="300">
                    <div class="step-card">
                        <div class="step-number">3</div>
                        <h3>{% t how.step3.title %}</h3>
                        <p>{% t how.step3.text %}</p>
                    </div>
                </div>
            </div>
        </div>
    </section><!-- End How It Works Section -->
    <!-- ======= Pricing Section ======= -->
    <section id="pricing" class="pricing-section">
        <div class="container" data-aos="fade-up">
            <header class="section-header">
                <h2>{% t pricing.title %}</h2>
                <p>{% t pricing.subtitle %}</p>
            </header>

            <!-- Billing Cycle Toggle (Monthly / Annual) -->
            <div class="pricing-toggle-wrapper" data-aos="fade-up" data-aos-delay="50">
                <span class="billing-cycle-label monthly active">{% t pricing.billing_monthly %}</span>
                <label class="pricing-switch" for="billing-toggle">
                    <input type="checkbox" id="billing-toggle" aria-label="{% t pricing.billing_toggle_aria %}">
                    <span class="pricing-slider"></span>
                </label>
                <span class="billing-cycle-label annual">
                    {% t pricing.billing_annual %}
                    <span class="badge-guaranteed">{% t pricing.guaranteed_gain_badge %}</span>
                </span>
            </div>

            <div class="row">
                <div class="col-lg-4 mb-4" data-aos="fade-up" data-aos-delay="100">
                    <div class="pricing-card" data-plan="starter">
                        <div class="card-body">
                            <h3 class="plan-name">{% t pricing.starter.name %}</h3>
                            <div class="plan-price">
                                <span class="price-original" data-original="{% t pricing.starter.price %}">{% t pricing.starter.price %}</span>
                                <span class="price-val" data-monthly="{% t pricing.starter.price %}" data-annual="{% t pricing.starter.price_annual %}">{% t pricing.starter.price %}</span>
                                <span class="price-period">{% t pricing.starter.period %}</span>
                            </div>
                            <div class="annual-billed-hint" data-annual-hint="{% t pricing.starter.annual_billed %}"></div>
                            <ul class="plan-features">
                                <li><i class="fa fa-check"></i> 3 {% t pricing.features.portfolios %}</li>
                                <li><i class="fa fa-check"></i> 10 {% t pricing.features.alarms %}</li>
                                <li><i class="fa fa-check"></i> {% t pricing.features.rag_200k %}</li>
                                <li><i class="fa fa-check"></i> {% t pricing.features.insights_8 %}</li>
                                <li><i class="fa fa-check"></i> {% t pricing.features.personalization %}</li>
                                <li><i class="fa fa-check"></i> {% t pricing.features.support_email %}</li>
                            </ul>
                            <a href="https://www.zigna.app/signup?plan=starter" class="btn-pricing" data-base-href="https://www.zigna.app/signup?plan=starter">
                            {% t pricing.starter.btn %}</a>
                        </div>
                    </div>
                </div>
                <div class="col-lg-4 mb-4" data-aos="fade-up" data-aos-delay="200">
                    <div class="pricing-card highlighted" data-plan="pro">
                        <div class="best-value">{% t pricing.best_value %}</div>
                        <div class="card-body">
                            <h3 class="plan-name">{% t pricing.pro.name %}</h3>
                            <div class="plan-price">
                                <span class="price-original" data-original="{% t pricing.pro.price %}">{% t pricing.pro.price %}</span>
                                <span class="price-val" data-monthly="{% t pricing.pro.price %}" data-annual="{% t pricing.pro.price_annual %}">{% t pricing.pro.price %}</span>
                                <span class="price-period">{% t pricing.starter.period %}</span>
                            </div>
                            <div class="annual-billed-hint" data-annual-hint="{% t pricing.pro.annual_billed %}"></div>
                            <p class="pricing-micro-proof">{% t pricing.pro_micro_proof %}</p>
                            <ul class="plan-features">
                                <li><i class="fa fa-check"></i> 10 {% t pricing.features.portfolios %}</li>
                                <li><i class="fa fa-check"></i> 50 {% t pricing.features.alarms %}</li>
                                <li><i class="fa fa-check"></i> {% t pricing.features.rag_1m %}</li>
                                <li><i class="fa fa-check"></i> {% t pricing.features.insights_2 %}</li>
                                <li><i class="fa fa-check"></i> {% t pricing.features.customization %}</li>
                                <li><i class="fa fa-check"></i> {% t pricing.features.support_priority %}</li>
                            </ul>
                            <a href="https://www.zigna.app/signup?plan=pro" class="btn-pricing primary" data-base-href="https://www.zigna.app/signup?plan=pro">{% t pricing.pro.btn %}</a>
                        </div>
                    </div>
                </div>
                <div class="col-lg-4 mb-4" data-aos="fade-up" data-aos-delay="300">
                    <div class="pricing-card" data-plan="enterprise">
                        <div class="card-body">
                            <h3 class="plan-name">{% t pricing.enterprise.name %}</h3>
                            <div class="plan-price">
                                <span class="price-original" data-original="{% t pricing.enterprise.price %}">{% t pricing.enterprise.price %}</span>
                                <span class="price-val" data-monthly="{% t pricing.enterprise.price %}" data-annual="{% t pricing.enterprise.price_annual %}">{% t pricing.enterprise.price %}</span>
                                <span class="price-period">{% t pricing.starter.period %}</span>
                            </div>
                            <div class="annual-billed-hint" data-annual-hint="{% t pricing.enterprise.annual_billed %}"></div>
                            <ul class="plan-features">
                                <li><i class="fa fa-check"></i> 50 {% t pricing.features.portfolios %}</li>
                                <li><i class="fa fa-check"></i> 200 {% t pricing.features.alarms %}</li>
                                <li><i class="fa fa-check"></i> {% t pricing.features.rag_5m %}</li>
                                <li><i class="fa fa-check"></i> {% t pricing.features.streaming %}</li>
                                <li><i class="fa fa-check"></i> {% t pricing.features.api %}</li>
                                <li><i class="fa fa-check"></i> {% t pricing.features.support_dedicated %}</li>
                            </ul>
                            <a href="https://www.zigna.app/signup?plan=enterprise" class="btn-pricing" data-base-href="https://www.zigna.app/signup?plan=enterprise">{% t pricing.enterprise.btn %}</a>
                        </div>
                    </div>
                </div>
            </div>
            <p class="pricing-simulation-note">{% t pricing.simulation_note %}</p>
        </div>
    </section><!-- End Pricing Section -->
    <!-- ======= CTA Section ======= -->
    <section id="cta" class="cta-section">
        <div class="container" data-aos="fade-up">
            <div class="row">
                <div class="col-lg-8 offset-lg-2 text-center">
                    <h2>{% t cta.title %}</h2>
                    <p>{% t cta.text %}</p>
                    <a href="https://www.zigna.app/signup" class="btn-cta">{% t cta.btn %}</a>
                    <p class="cta-note">{% t cta.note %}</p>
                </div>
            </div>
        </div>
    </section><!-- End CTA Section -->

    <!-- ======= Social Links Section ======= -->
    <section id="social-links" class="social-links-section">
        <div class="container" data-aos="fade-up">
            <header class="section-header">
                <h2>{% t social.title %}</h2>
                <p>{% t social.subtitle %}</p>
            </header>
            <div class="row justify-content-center">
                <div class="col-lg-4 col-md-6 mb-4" data-aos="zoom-in" data-aos-delay="100">
                    <a href="https://www.facebook.com/profile.php?id=61585954088992" target="_blank" class="social-card facebook">
                        <div class="social-icon">
                            <i class="fa fa-facebook"></i>
                        </div>
                        <h3>Facebook</h3>
                        <p>{% t social.facebook_text %}</p>
                    </a>
                </div>
                <div class="col-lg-4 col-md-6 mb-4" data-aos="zoom-in" data-aos-delay="200">
                    <a href="https://www.instagram.com/zignalatam" target="_blank" class="social-card instagram">
                        <div class="social-icon">
                            <i class="fa fa-instagram"></i>
                        </div>
                        <h3>Instagram</h3>
                        <p>{% t social.instagram_text %}</p>
                    </a>
                </div>
                <div class="col-lg-4 col-md-6 mb-4" data-aos="zoom-in" data-aos-delay="300">
                    <a href="https://www.linkedin.com/company/zigna-app/" target="_blank" class="social-card linkedin">
                        <div class="social-icon">
                            <i class="fa fa-linkedin"></i>
                        </div>
                        <h3>LinkedIn</h3>
                        <p>{% t social.linkedin_text %}</p>
                    </a>
                </div>
            </div>
        </div>
    </section><!-- End Social Links Section -->

    <!-- ======= Contact Section ======= -->
    <section id="contact">
        <div class="container-fluid" data-aos="fade-up">
            <div class="section-header">
                <h3>{% t contact.title %}</h3>
                <p>{% t contact.subtitle %}</p>
            </div>
            <div class="row">
                <div class="col-lg-6 offset-lg-3">
                    <div class="form">
                        <form class="php-email-form" name="zigna-contacto" netlify data-recaptcha-sitekey="6Ldr68YZAAAAAJ3gOn0JI3Sd-KabCsfkIQNDsluz">
                            <input type="hidden" id="g-recaptcha-response" name="g-recaptcha-response">
                            <div class="form-row">
                                <div class="form-group col-lg-6">
                                    <input type="text" name="nombre" class="form-control" id="nombre"
                                        placeholder="{% t contact.name_placeholder %}" data-rule="minlen:4" data-msg="{% t contact.min_chars %}" />
                                    <div class="validate"></div>
                                </div>
                                <div class="form-group col-lg-6">
                                    <input type="email" class="form-control" name="email" id="email"
                                        placeholder="{% t contact.email_placeholder %}" data-rule="email" data-msg="{% t contact.email_error %}" />
                                    <div class="validate"></div>
                                </div>
                            </div>
                            <div class="form-group">
                                <textarea class="form-control" name="mensaje" id="message" rows="5"
                                    data-msg="{% t contact.message_optional %}" placeholder="{% t contact.message_placeholder %}"></textarea>
                            </div>
                            <div class="my-3">
                                <div class="loading">{% t contact.loading %}</div>
                                <div class="error-message">{% t contact.error %}</div>
                                <div class="sent-message">{% t contact.success %}</div>
                            </div>
                            <div class="text-center">
                                <button type="submit" title="{% t contact.send_title %}" class="fa-inactive">{% t contact.btn %}</button>
                            </div>
                            <div id="recaptcha-container"></div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    </section><!-- End Contact Section -->
</main><!-- End #main -->
