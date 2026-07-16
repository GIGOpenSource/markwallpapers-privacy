<template>
	<view class="support-page">
		<!-- Header Section -->
		<view class="header-section">
			<view class="header-nav">
				<text class="nav-link" @click="goHome">{{ t('home') }}</text>
				<text class="nav-link" @click="goPrivacy">{{ t('privacy.pageTitle') }}</text>
				<text class="nav-link" @click="goTerms">{{ t('terms') }}</text>
				<text class="nav-link">{{ t('support') }}</text>
				<LanguageSwitcher />
			</view>
			<view class="header-title">{{ t('supportPage.header') }}</view>
		</view>

		<!-- Content Section -->
		<view class="content-section">
			<view class="content-wrapper">
				<text class="main-title">{{ t('supportPage.header') }}</text>
				
				<view class="intro-text">
					<text>{{ t('supportPage.intro') }}</text>
				</view>

				<view class="section">
					<text class="section-title">{{ t('supportPage.faqTitle') }}</text>
					
					<view class="faq-item">
						<text class="faq-question">{{ t('supportPage.faq1.q') }}</text>
						<view class="faq-answer">
							<text>{{ t('supportPage.faq1.a') }}</text>
						</view>
					</view>

					<view class="faq-item">
						<text class="faq-question">{{ t('supportPage.faq2.q') }}</text>
						<view class="faq-answer">
							<text>{{ t('supportPage.faq2.a1') }}</text>
							<text>{{ t('supportPage.faq2.a2') }}</text>
							<text>{{ t('supportPage.faq2.a3') }}</text>
							<text>{{ t('supportPage.faq2.a4') }}</text>
							<text>{{ t('supportPage.faq2.a5') }}</text>
						</view>
					</view>

					<view class="faq-item">
						<text class="faq-question">{{ t('supportPage.faq3.q') }}</text>
						<view class="faq-answer">
							<text>{{ t('supportPage.faq3.a') }}</text>
						</view>
					</view>

					<view class="faq-item">
						<text class="faq-question">{{ t('supportPage.faq4.q') }}</text>
						<view class="faq-answer">
							<text>{{ t('supportPage.faq4.a') }}</text>
						</view>
					</view>

					<view class="faq-item">
						<text class="faq-question">{{ t('supportPage.faq5.q') }}</text>
						<view class="faq-answer">
							<text>{{ t('supportPage.faq5.a') }}</text>
						</view>
					</view>

					<view class="faq-item">
						<text class="faq-question">{{ t('supportPage.faq6.q') }}</text>
						<view class="faq-answer">
							<text>{{ t('supportPage.faq6.a') }}</text>
						</view>
					</view>
				</view>

				<view class="section">
					<text class="section-title">{{ t('supportPage.contactTitle') }}</text>
					<view class="contact-info">
						<view class="contact-item">
							<text class="contact-label">{{ t('supportPage.contactEmailLabel') }}</text>
							<text class="contact-value">{{ t('supportPage.contactEmailValue') }}</text>
						</view>
						<view class="contact-item">
							<text class="contact-label">{{ t('supportPage.contactWorkLabel') }}</text>
							<text class="contact-value">{{ t('supportPage.contactWorkValue') }}</text>
						</view>
						<view class="contact-item">
							<text class="contact-label">{{ t('supportPage.contactResponseLabel') }}</text>
							<text class="contact-value">{{ t('supportPage.contactResponseValue') }}</text>
						</view>
					</view>
				</view>

				<view class="section">
					<text class="section-title">{{ t('supportPage.troubleshootingTitle') }}</text>
					<view class="troubleshooting-list">
						<view class="troubleshooting-item">
							<text class="troubleshooting-title">{{ t('supportPage.trouble1.title') }}</text>
							<text>{{ t('supportPage.trouble1.a1') }}</text>
							<text>{{ t('supportPage.trouble1.a2') }}</text>
							<text>{{ t('supportPage.trouble1.a3') }}</text>
							<text>{{ t('supportPage.trouble1.a4') }}</text>
						</view>
						<view class="troubleshooting-item">
							<text class="troubleshooting-title">{{ t('supportPage.trouble2.title') }}</text>
							<text>{{ t('supportPage.trouble2.a1') }}</text>
							<text>{{ t('supportPage.trouble2.a2') }}</text>
							<text>{{ t('supportPage.trouble2.a3') }}</text>
						</view>
						<view class="troubleshooting-item">
							<text class="troubleshooting-title">{{ t('supportPage.trouble3.title') }}</text>
							<text>{{ t('supportPage.trouble3.a1') }}</text>
							<text>{{ t('supportPage.trouble3.a2') }}</text>
							<text>{{ t('supportPage.trouble3.a3') }}</text>
							<text>{{ t('supportPage.trouble3.a4') }}</text>
						</view>
					</view>
				</view>

				<view class="section">
					<text class="section-title">{{ t('supportPage.feedbackTitle') }}</text>
					<view class="section-content">
						<text>{{ t('supportPage.feedbackContent') }}</text>
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
import LanguageSwitcher from '@/components/LanguageSwitcher.vue'
const { t, locale } = useI18n()

function goHome() {
  uni.reLaunch({ url: '/pages/index/index' })
}
function goPrivacy() {
  uni.navigateTo({
    url: '/pages/privacy/privacy',
    fail: () => {
      uni.reLaunch({ url: '/pages/privacy/privacy' })
    }
  })
}
function goTerms() {
  uni.navigateTo({
    url: '/pages/terms/terms',
    fail: () => {
      uni.reLaunch({ url: '/pages/terms/terms' })
    }
  })
}
</script>

<style scoped>
.support-page {
	min-height: 100vh;
	background-color: #ffffff;
}

/* Header Section */
.header-section {
	background: linear-gradient(135deg, #4a4a4a 0%, #2d2d2d 100%);
	padding: 40rpx 30rpx 80rpx;
	padding-top: calc(40rpx + var(--status-bar-height, 0px));
	position: relative;
	overflow: hidden;
}

.header-nav {
	display: flex;
	justify-content: flex-end;
	align-items: center;
	gap: 30rpx;
	margin-bottom: 60rpx;
	position: relative;
	z-index: 1;
}

.nav-link {
	color: #ffffff;
	font-size: 28rpx;
	cursor: pointer;
	transition: opacity 0.3s;
	position: relative;
	padding-bottom: 5rpx;
}

.nav-link.active {
	font-weight: bold;
	opacity: 1;
}

.nav-link.active::after {
	content: '';
	position: absolute;
	bottom: 0;
	left: 0;
	right: 0;
	height: 3rpx;
	background-color: #ff0000;
}

.nav-link:not(.active) {
	opacity: 0.8;
}

.search-icon {
	color: #ffffff;
	font-size: 32rpx;
	margin-left: 20rpx;
}

.header-section::before {
	content: '';
	position: absolute;
	top: 0;
	left: 0;
	right: 0;
	bottom: 0;
	background: 
		radial-gradient(circle at 20% 30%, rgba(60, 60, 60, 0.8) 0%, transparent 50%),
		radial-gradient(circle at 80% 70%, rgba(40, 40, 40, 0.6) 0%, transparent 50%);
	pointer-events: none;
}

.header-title {
	color: #ffffff;
	font-size: 72rpx;
	font-weight: 300;
	text-align: center;
	letter-spacing: 2rpx;
	position: relative;
	z-index: 1;
}

/* Content Section */
.content-section {
	background-color: #ffffff;
	padding: 60rpx 40rpx;
}

.content-wrapper {
	max-width: 1200rpx;
	margin: 0 auto;
}

.main-title {
	display: block;
	font-size: 48rpx;
	font-weight: bold;
	color: #000000;
	margin-bottom: 40rpx;
	letter-spacing: 2rpx;
}

.intro-text {
	margin-bottom: 50rpx;
}

.intro-text text {
	display: block;
	font-size: 30rpx;
	line-height: 1.8;
	color: #333333;
	margin-bottom: 20rpx;
}

.section {
	margin-bottom: 50rpx;
}

.section-title {
	display: block;
	font-size: 36rpx;
	font-weight: bold;
	color: #000000;
	margin-bottom: 30rpx;
}

.faq-item {
	margin-bottom: 40rpx;
	padding-bottom: 30rpx;
	border-bottom: 1rpx solid #e0e0e0;
}

.faq-question {
	display: block;
	font-size: 32rpx;
	font-weight: bold;
	color: #000000;
	margin-bottom: 20rpx;
}

.faq-answer {
	margin-top: 15rpx;
}

.faq-answer text {
	display: block;
	font-size: 28rpx;
	line-height: 1.8;
	color: #333333;
	margin-bottom: 10rpx;
}

.contact-info {
	margin-top: 20rpx;
}

.contact-item {
	margin-bottom: 25rpx;
}

.contact-label {
	font-size: 30rpx;
	font-weight: bold;
	color: #000000;
	margin-right: 15rpx;
}

.contact-value {
	font-size: 28rpx;
	color: #333333;
}

.troubleshooting-list {
	margin-top: 20rpx;
}

.troubleshooting-item {
	margin-bottom: 35rpx;
	padding: 25rpx;
	background-color: #f5f5f5;
	border-radius: 10rpx;
}

.troubleshooting-title {
	display: block;
	font-size: 30rpx;
	font-weight: bold;
	color: #000000;
	margin-bottom: 15rpx;
}

.troubleshooting-item text {
	display: block;
	font-size: 28rpx;
	line-height: 1.8;
	color: #333333;
	margin-bottom: 10rpx;
	margin-left: 20rpx;
}

.section-content {
	margin-top: 20rpx;
}

.section-content text {
	display: block;
	font-size: 28rpx;
	line-height: 1.8;
	color: #333333;
}

/* Responsive adjustments */
@media screen and (max-width: 750rpx) {
	.header-title {
		font-size: 56rpx;
	}
	
	.content-section {
		padding: 40rpx 30rpx;
	}
}
</style>
