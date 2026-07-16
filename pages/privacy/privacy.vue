<template>
	<view class="privacy-page">
		<!-- Header Section -->
		<view class="header-section">
			<view class="header-nav">
				<text class="nav-link" @click="goHome">{{ t('home') }}</text>
				<text class="nav-link">{{ t('privacy.pageTitle') }}</text>
				<text class="nav-link" @click="goTerms">{{ t('terms') }}</text>
				<text class="nav-link" @click="goSupport">{{ t('support') }}</text>
				<LanguageSwitcher />
			</view>
			<view class="header-title">{{ t('privacy.header') }}</view>
		</view>

		<!-- Content Section -->
		<view class="content-section">
			<view class="content-wrapper">
				<text class="main-title">{{ t('privacy.pageTitle') }}</text>
				<view class="intro-text">
					<text>{{ t('privacy.intro') }}</text>
				</view>

				<view class="section">
					<text class="section-title">{{ t('privacy.scopeTitle') }}</text>
					<view class="section-content">
						<text>{{ t('privacy.scopeContent') }}</text>
						<view class="scope-list">
							<text>• {{ t('privacy.scopeList[0]') }}</text>
							<text>• {{ t('privacy.scopeList[1]') }}</text>
							<text>• {{ t('privacy.scopeList[2]') }}</text>
							<text>• {{ t('privacy.scopeList[3]') }}</text>
						</view>
					</view>
				</view>

				<view class="section">
					<text class="section-title">{{ t('privacy.collectTitle') }}</text>
					<view class="section-content">
						<text class="subsection-title">{{ t('privacy.collectNecessary') }}</text>
						<text>{{ t('privacy.collectAccount') }}</text>
						<text>{{ t('privacy.collectScreenshot') }}</text>
					</view>
					<view class="section-content">
						<text class="subsection-title">{{ t('privacy.collectUsage') }}</text>
						<text>{{ t('privacy.collectOCR') }}</text>
						<text>{{ t('privacy.collectLocal') }}</text>
						<text>{{ t('privacy.collectReport') }}</text>
					</view>
					<view class="section-content">
						<text class="subsection-title">{{ t('privacy.collectAuto') }}</text>
						<text>{{ t('privacy.collectAutoText') }}</text>
					</view>
				</view>

				<view class="section">
					<text class="section-title">{{ t('privacy.storeTitle') }}</text>
					<view class="section-content">
						<text class="subsection-title">{{ t('privacy.storeCloud') }}</text>
						<text>{{ t('privacy.storeCloudText') }}</text>
					</view>
					<view class="section-content">
						<text class="subsection-title">{{ t('privacy.storeDelete') }}</text>
						<text>{{ t('privacy.storeDeleteText') }}</text>
					</view>
					<view class="section-content">
						<text class="subsection-title">{{ t('privacy.storeSecurity') }}</text>
						<text>{{ t('privacy.storeSecurityText') }}</text>
					</view>
				</view>

				<view class="section">
					<text class="section-title">{{ t('privacy.shareTitle') }}</text>
					<view class="section-content">
						<text class="subsection-title">{{ t('privacy.shareNoSell') }}</text>
						<text>{{ t('privacy.shareNoSellText') }}</text>
						<text>{{ t('privacy.shareAuth') }}</text>
						<text>{{ t('privacy.shareLaw') }}</text>
						<text>{{ t('privacy.shareProtect') }}</text>
					</view>
				</view>

				<view class="section">
					<text class="section-title">{{ t('privacy.rightsTitle') }}</text>
					<view class="section-content">
						<text class="subsection-title">{{ t('privacy.rightsOperate') }}</text>
						<text>{{ t('privacy.rightsOperateText') }}</text>
					</view>
					<view class="section-content">
						<text class="subsection-title">{{ t('privacy.rightsReport') }}</text>
						<text>{{ t('privacy.rightsReportText') }}</text>
					</view>
				</view>

				<view class="section">
					<text class="section-title">{{ t('privacy.updateTitle') }}</text>
					<view class="section-content">
						<text>{{ t('privacy.updateText') }}</text>
					</view>
				</view>

				<view class="section">
					<text class="section-title">{{ t('privacy.contactTitle') }}</text>
					<view class="section-content">
						<text>{{ t('privacy.contactText') }}</text>
						<text>{{ t('privacy.contactCompany') }}</text>
						<text>{{ t('privacy.contactEmail') }}</text>
						<text>{{ t('privacy.contactPhone') }}</text>
						<text>{{ t('privacy.contactWorktime') }}</text>
						<text>{{ t('privacy.contactResponse') }}</text>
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
	uni.navigateTo({
		url: '/pages/index/index',
		fail: (err) => {
			console.error('跳转失败:', err);
			uni.reLaunch({
				url: '/pages/index/index',
				fail: (err2) => {
					console.error('reLaunch 也失败:', err2);
					uni.showToast({
						title: '页面跳转失败，请检查 pages.json 配置',
						icon: 'none',
						duration: 3000
					});
				}
			});
		}
	});
}
function goTerms() {
	uni.navigateTo({
		url: '/pages/terms/terms',
		fail: (err) => {
			console.error('跳转失败:', err);
			uni.reLaunch({
				url: '/pages/terms/terms',
				fail: (err2) => {
					console.error('reLaunch 也失败:', err2);
					uni.showToast({
						title: '页面跳转失败，请检查 pages.json 配置',
						icon: 'none',
						duration: 3000
					});
				}
			});
		}
	});
}
function goSupport() {
	uni.navigateTo({
		url: '/pages/support/support',
		fail: (err) => {
			console.error('跳转失败:', err);
			uni.reLaunch({
				url: '/pages/support/support',
				fail: (err2) => {
					console.error('reLaunch 也失败:', err2);
					uni.showToast({
						title: '页面跳转失败，请检查 pages.json 配置',
						icon: 'none',
						duration: 3000
					});
				}
			});
		}
	});
}
</script>

<style scoped>
.privacy-page {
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
	margin-top: 20rpx;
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

.subsection-title {
	font-weight: bold;
	font-size: 30rpx;
	margin-top: 30rpx !important;
	margin-bottom: 20rpx !important;
	color: #000000;
	display: block;
}

.section-content .scope-list {
  margin-top: 10rpx;
  margin-left: 20rpx;
}
.section-content .scope-list text {
  display: flex;
  align-items: center;
  font-size: 28rpx;
  line-height: 2;
  color: #333333;
  margin-bottom: 8rpx;
  padding-left: 10rpx;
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
