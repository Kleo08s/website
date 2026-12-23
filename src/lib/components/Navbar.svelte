<script lang="ts">
	import {
		House,
		FolderGit2,
		Activity,
		ChartColumnIncreasing,
		Toolbox,
		Menu,
		X
	} from 'lucide-svelte';

	let menuOpen = $state(false);

	function closeMenu() {
		menuOpen = false;
	}

	function handleKeydown(event: KeyboardEvent) {
		if (event.key === 'Escape') closeMenu();
	}
</script>

<svelte:window onkeydown={handleKeydown} />

<div class="navbar">
	<div class="part">
		<a class="btn btn-ghost" href="#">Kleo08s</a>
	</div>

	<div class="part" id="menubar">
		<a class="btn btn-ghost ghost" href="#"><House /> Home</a>
		<a class="btn btn-ghost ghost" href="#"><FolderGit2 /> Projects</a>
		<a class="btn btn-ghost ghost" href="#"><Activity /> Activity</a>
		<a class="btn btn-ghost ghost" href="#"><ChartColumnIncreasing /> Stats</a>
		<a class="btn btn-ghost ghost" href="#"><Toolbox /> Tools</a>
		<a class="btn btn-primary" href="#">Discord</a>
	</div>

	<button
		type="button"
		class="btn btn-ghost"
		id="hamburger"
		onclick={() => (menuOpen = !menuOpen)}
		aria-expanded={menuOpen}
		aria-controls="mobileMenu"
		aria-label={menuOpen ? 'Close menu' : 'Open menu'}
	>
		<Menu />
	</button>
</div>

<button
	class={menuOpen ? 'menu-overlay open' : 'menu-overlay'}
	onclick={closeMenu}
	aria-label="Close menu"
	aria-hidden={!menuOpen}
	tabindex={menuOpen ? 0 : -1}
></button>

<div class:open={menuOpen} class="mobile-menu" id="mobileMenu">
	<a class="btn btn-ghost" href="#" onclick={closeMenu}><X /> Close</a>
	<a class="btn btn-ghost ghost" href="#"><House /> Home</a>
	<a class="btn btn-ghost ghost" href="#"><FolderGit2 /> Projects</a>
	<a class="btn btn-ghost ghost" href="#"><Activity /> Activity</a>
	<a class="btn btn-ghost ghost" href="#"><ChartColumnIncreasing /> Stats</a>
	<a class="btn btn-ghost ghost" href="#"><Toolbox /> Tools</a>
	<a class="btn btn-primary" href="#">Discord</a>
</div>

<div style="padding-bottom: 5rem;"></div>
