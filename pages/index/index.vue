<template>
	<view class="home-page">
		<!-- Header Section -->
		<view class="header-section">
			<view class="header-nav">
				<text class="nav-link">{{t('home')}}</text>
				<text class="nav-link" @click="goPrivacy">{{ t('privacy.pageTitle') }}</text>
				<text class="nav-link" @click="goTerms">{{t('terms')}}</text>
				<text class="nav-link" @click="goSupport">{{t('support')}}</text>
				<LanguageSwitcher />
			</view>
			<view class="header-title">{{t('title')}}</view>
		</view>

		<!-- Content Section -->
		<view class="content-section">
			<view class="content-wrapper">
				<view class="intro-text">
					<text>{{t('intro')}}</text>
				</view>

				<view class="section">
					<text class="section-title">{{t('features')}}</text>
					<view class="features-list">
						<view class="feature-item">
							<text class="feature-bullet">1.</text>
							<text class="feature-text">{{t('feature1')}}</text>
						</view>
						<view class="feature-item">
							<text class="feature-bullet">2.</text>
							<text class="feature-text">{{t('feature2')}}</text>
						</view>
						<!-- <view class="feature-item">
							<text class="feature-bullet">鈥�</text>
							<text class="feature-text">鏀炬澗闊虫晥 - 鑱嗗惉鑷劧闊虫晥锛岀紦瑙ｅ帇鍔涳紝鏀炬澗韬績銆�</text>
						</view> -->
						<!-- <view class="feature-item">
							<text class="feature-bullet">鈥�</text>
							<text class="feature-text">鍋ュ悍鐭ヨ瘑 - 娴忚鍋ュ悍鏂囩珷锛屾彁鍗囧仴搴锋剰璇嗐��/<text>
						</view> -->
						<!-- <view class="feature-item">
							<text class="feature-bullet">鈥�</text>
							<text class="feature-text">鍘嗗彶瓒嬪娍 - 鍒嗘瀽杩囧線鏁版嵁锛屽彂鐜板叧閿仴搴锋ā寮忋��/<text>
						</view> -->
					</view>
				</view>

				<view class="section">
					<text class="section-title">{{t('disclaimer')}}</text>
					<view class="disclaimer-text">
						<text>{{t('disclaimerText')}}</text>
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

function goPrivacy() {
	uni.navigateTo({
		url: '/pages/privacy/privacy',
		fail: (err) => {
			console.error('跳转失败:', err);
			uni.reLaunch({
				url: '/pages/privacy/privacy',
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
.home-page {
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

/* .nav-link.active::after {
	content: '';
	position: absolute;
	bottom: 0;
	left: 0;
	right: 0;
	height: 3rpx;
	background-color: #ff0000;
} */

.nav-link:not(.active) {
	opacity: 0.8;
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
	padding: 80rpx 40rpx;
}

.content-wrapper {
	max-width: 1200rpx;
	margin: 0 auto;
}

.intro-text {
	margin-bottom: 60rpx;
}

.intro-text text {
	display: block;
	font-size: 32rpx;
	line-height: 1.8;
	color: #333333;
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

.features-list {
	margin-top: 20rpx;
}

.feature-item {
	display: flex;
	margin-bottom: 20rpx;
	align-items: flex-start;
}

.feature-bullet {
	font-size: 28rpx;
	color: #333333;
	margin-right: 15rpx;
	flex-shrink: 0;
	margin-top: 2rpx;
}

.feature-text {
	font-size: 28rpx;
	line-height: 1.8;
	color: #333333;
	flex: 1;
}

.disclaimer-text {
	margin-top: 20rpx;
}

.disclaimer-text text {
	display: block;
	font-size: 28rpx;
	line-height: 1.8;
	color: #333333;
}

/* Responsive adjustments */
@media screen and (max-width: 750rpx) {
	.header-nav {
		flex-wrap: wrap;
		justify-content: center;
		gap: 20rpx;
	}
	
	.header-title {
		font-size: 56rpx;
	}
	
	.content-section {
		padding: 60rpx 30rpx;
	}
}
</style>
