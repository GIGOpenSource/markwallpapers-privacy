<template>
	<view class="terms-page">
		<!-- Header Section -->
		<view class="header-section">
			<view class="header-nav">
				<text class="nav-link" @click="goHome">{{ t('home') }}</text>
			<text class="nav-link" @click="goPrivacy">{{ t('privacy.pageTitle') }}</text>
				<text class="nav-link">{{ t('terms') }}</text>
				<text class="nav-link" @click="goSupport">{{ t('support') }}</text>
				<LanguageSwitcher />
			</view>
			<view class="header-title">{{ t('termsPage.header') }}</view>
		</view>

		<!-- Content Section -->
		<view class="content-section">
			<view class="content-wrapper">
				<text class="main-title">{{ t('termsPage.pageTitle') }}</text>
				<view class="intro-text">
					<text>{{ t('termsPage.intro') }}</text>
				</view>

				<view class="section">
					<text class="section-title">{{ t('termsPage.acceptTitle') }}</text>
					<view class="section-content">
						<text>{{ t('termsPage.acceptContent') }}</text>
					</view>
				</view>

				<view class="section">
					<text class="section-title">{{ t('termsPage.descTitle') }}</text>
					<view class="section-content">
						<text>{{ t('termsPage.descContent') }}</text>
						<text>{{ t('termsPage.descList1') }}</text>
						<text>{{ t('termsPage.descList2') }}</text>
						<text>{{ t('termsPage.descList3') }}</text>
					</view>
				</view>

				<view class="section">
					<text class="section-title">{{ t('termsPage.qualifyTitle') }}</text>
					<view class="section-content">
						<text>{{ t('termsPage.qualifyContent') }}</text>
					</view>
				</view>

				<view class="section">
					<text class="section-title">{{ t('termsPage.accountTitle') }}</text>
					<view class="section-content">
						<text>{{ t('termsPage.accountContent') }}</text>
						<text>{{ t('termsPage.accountList1') }}</text>
						<text>{{ t('termsPage.accountList2') }}</text>
						<text>{{ t('termsPage.accountList3') }}</text>
						<text>{{ t('termsPage.accountList4') }}</text>
					</view>
				</view>

				<view class="section">
					<text class="section-title">{{ t('termsPage.useTitle') }}</text>
					<view class="section-content">
						<text>{{ t('termsPage.useContent') }}</text>
						<text>{{ t('termsPage.useList1') }}</text>
						<text>{{ t('termsPage.useList2') }}</text>
						<text>{{ t('termsPage.useList3') }}</text>
						<text>{{ t('termsPage.useList4') }}</text>
						<text>{{ t('termsPage.useList5') }}</text>
					</view>
				</view>

				<view class="section">
					<text class="section-title">{{ t('termsPage.ipTitle') }}</text>
					<view class="section-content">
						<text>{{ t('termsPage.ipContent') }}</text>
					</view>
				</view>

				<view class="section">
					<text class="section-title">{{ t('termsPage.modifyTitle') }}</text>
					<view class="section-content">
						<text>{{ t('termsPage.modifyContent') }}</text>
					</view>
				</view>

				<view class="section">
					<text class="section-title">{{ t('termsPage.disclaimerTitle') }}</text>
					<view class="section-content">
						<text>{{ t('termsPage.disclaimerContent1') }}</text>
					</view>
					<view class="section-content">
						<text>{{ t('termsPage.disclaimerContent2') }}</text>
					</view>
					<view class="section-content">
						<text>{{ t('termsPage.disclaimerContent3') }}</text>
					</view>
					<view class="section-content">
						<text>{{ t('termsPage.disclaimerContent4') }}</text>
					</view>
				</view>

				<view class="section">
					<text class="section-title">{{ t('termsPage.contactTitle') }}</text>
					<view class="section-content">
						<text>{{ t('termsPage.contactContent') }}</text>
						<text>{{ t('termsPage.contactCompany') }}</text>
						<text>{{ t('termsPage.contactEmail') }}</text>
						<text>{{ t('termsPage.contactPhone') }}</text>
						<text>{{ t('termsPage.contactWorktime') }}</text>
						<text>{{ t('termsPage.contactResponse') }}</text>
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
function goSupport() {
  uni.navigateTo({
    url: '/pages/support/support',
    fail: () => {
      uni.reLaunch({ url: '/pages/support/support' })
    }
  })
}
</script>

<style scoped>
.terms-page {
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
	margin-top: 40rpx;
	padding-bottom: 15rpx;
	border-bottom: 2rpx solid #e0e0e0;
}

.section-title:first-child {
	margin-top: 0;
}

.section-content {
	margin-bottom: 30rpx;
}

.section-content text {
	display: block;
	font-size: 28rpx;
	line-height: 2;
	color: #333333;
	margin-bottom: 15rpx;
	text-indent: 0;
}

.section-content text:first-child {
	margin-top: 0;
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