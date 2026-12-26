import{c as pe,M as z,O as We,B as he,F as Se,S as k,U as fe,V as T,W as J,H as ee,N as Qe,C as Ue,a as y,b as I,A as H,d as te,r as b,e as qe,f as Xe,P as Ye,g as Ze,h as Ke,i as $e,j as ue,G as Re,k as Be,T as ke,l as Je,m as et,n as V,o as tt,p as Ee,q as _e,s as c}from"./index-jJvUfjb4.js";/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const st=pe("FastForward",[["polygon",{points:"13 19 22 12 13 5 13 19",key:"587y9g"}],["polygon",{points:"2 19 11 12 2 5 2 19",key:"3pweh0"}]]);/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const it=pe("Volume2",[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]]);/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const at=pe("VolumeX",[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15",key:"1ewh16"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15",key:"5ykzw1"}]]),Ne={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class W{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const ot=new We(-1,1,1,-1,0,1);class rt extends he{constructor(){super(),this.setAttribute("position",new Se([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Se([0,2,0,0,2,0],2))}}const nt=new rt;class Ve{constructor(e){this._mesh=new z(nt,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,ot)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class ze extends W{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof k?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=fe.clone(e.uniforms),this.material=new k({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Ve(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Pe extends W{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const a=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let r,o;this.inverse?(r=0,o=1):(r=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(a.REPLACE,a.REPLACE,a.REPLACE),s.buffers.stencil.setFunc(a.ALWAYS,r,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(a.EQUAL,1,4294967295),s.buffers.stencil.setOp(a.KEEP,a.KEEP,a.KEEP),s.buffers.stencil.setLocked(!0)}}class lt extends W{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class ct{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new T);this._width=i.width,this._height=i.height,t=new J(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ee}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ze(Ne),this.copyPass.material.blending=Qe,this.clock=new Ue}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let a=0,s=this.passes.length;a<s;a++){const r=this.passes[a];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(a),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),r.needsSwap){if(i){const o=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Pe!==void 0&&(r instanceof Pe?i=!0:r instanceof lt&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new T);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,a=this._height*this._pixelRatio;this.renderTarget1.setSize(i,a),this.renderTarget2.setSize(i,a);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,a)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class ut extends W{constructor(e,t,i=null,a=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=a,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new y}render(e,t,i){const a=e.autoClear;e.autoClear=!1;let s,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),e.autoClear=a}}const ht={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new y(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class F extends W{constructor(e,t,i,a){super(),this.strength=t!==void 0?t:1,this.radius=i,this.threshold=a,this.resolution=e!==void 0?new T(e.x,e.y):new T(256,256),this.clearColor=new y(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new J(s,r,{type:ee}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let x=0;x<this.nMips;x++){const A=new J(s,r,{type:ee});A.texture.name="UnrealBloomPass.h"+x,A.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(A);const C=new J(s,r,{type:ee});C.texture.name="UnrealBloomPass.v"+x,C.texture.generateMipmaps=!1,this.renderTargetsVertical.push(C),s=Math.round(s/2),r=Math.round(r/2)}const o=ht;this.highPassUniforms=fe.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=a,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new k({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const n=[3,5,7,9,11];s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let x=0;x<this.nMips;x++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(n[x])),this.separableBlurMaterials[x].uniforms.invSize.value=new T(1/s,1/r),s=Math.round(s/2),r=Math.round(r/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const w=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=w,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const d=Ne;this.copyUniforms=fe.clone(d.uniforms),this.blendMaterial=new k({uniforms:this.copyUniforms,vertexShader:d.vertexShader,fragmentShader:d.fragmentShader,blending:H,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new y,this.oldClearAlpha=1,this.basic=new te,this.fsQuad=new Ve(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),a=Math.round(t/2);this.renderTargetBright.setSize(i,a);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,a),this.renderTargetsVertical[s].setSize(i,a),this.separableBlurMaterials[s].uniforms.invSize.value=new T(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2)}render(e,t,i,a,s){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const r=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this.fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[n].uniforms.direction.value=F.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[n]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=F.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[n]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[n];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=r}getSeperableBlurMaterial(e){const t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new k({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new T(.5,.5)},direction:{value:new T(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new k({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}F.BlurDirectionX=new T(1,0);F.BlurDirectionY=new T(0,1);const Oe=[{id:"act1",start:.15,text:"Beyond everything you know..."},{id:"act2",start:2.05,text:"...lies a universe of infinite possibilities."},{id:"act3",start:4.15,text:"Where imagination becomes reality..."},{id:"act4",start:6.15,caption:"Welcome to INSPIRIA 6.0."},{id:"act5",start:8.55,caption:"YOUR STORY BEGINS HERE."}];class ft{constructor(){this.ctx=null,this.masterGain=null,this.isEnabled=!1,this.activeNodes=[],this.scheduledTimers=[]}createNoiseBuffer(e=2){const t=this.ctx.sampleRate,i=Math.floor(t*e),a=this.ctx.createBuffer(1,i,t),s=a.getChannelData(0);for(let r=0;r<i;r++)s[r]=Math.random()*2-1;return a}trackNode(e){return this.activeNodes.push(e),e}enable(e=0){if(this.isEnabled)return!0;const t=window.AudioContext||window.webkitAudioContext;return t?(this.ctx||(this.ctx=new t,this.masterGain=this.ctx.createGain(),this.masterGain.gain.setValueAtTime(.85,this.ctx.currentTime),this.masterGain.connect(this.ctx.destination)),this.ctx.state==="suspended"&&this.ctx.resume(),this.isEnabled=!0,this.scheduleScoreFrom(e),!0):!1}disable(){var e;this.isEnabled=!1,this.clearTimers(),this.stopAudioNodes(),(e=this.voice)==null||e.pause()}clearTimers(){this.scheduledTimers.forEach(e=>clearTimeout(e)),this.scheduledTimers=[]}stopAudioNodes(){this.activeNodes.forEach(e=>{try{typeof e.stop=="function"&&e.stop(),typeof e.disconnect=="function"&&e.disconnect()}catch{}}),this.activeNodes=[]}playHeartbeat(e){if(!this.ctx||!this.isEnabled)return;const t=this.ctx.currentTime+e,i=(a,s,r)=>{const o=this.trackNode(this.ctx.createOscillator()),n=this.trackNode(this.ctx.createGain());o.type="sine",o.frequency.setValueAtTime(s,t+a),o.frequency.exponentialRampToValueAtTime(28,t+a+.22),n.gain.setValueAtTime(.001,t+a),n.gain.linearRampToValueAtTime(r,t+a+.025),n.gain.exponentialRampToValueAtTime(.001,t+a+.28),o.connect(n),n.connect(this.masterGain),o.start(t+a),o.stop(t+a+.3)};i(0,74,.55),i(.22,62,.38)}playSubBassImpact(e,t=.7){if(!this.ctx||!this.isEnabled)return;const i=this.ctx.currentTime+e,a=this.trackNode(this.ctx.createOscillator()),s=this.trackNode(this.ctx.createGain());a.type="sine",a.frequency.setValueAtTime(105,i),a.frequency.exponentialRampToValueAtTime(26,i+.95),s.gain.setValueAtTime(.001,i),s.gain.linearRampToValueAtTime(t,i+.02),s.gain.exponentialRampToValueAtTime(.001,i+1.25),a.connect(s),s.connect(this.masterGain),a.start(i),a.stop(i+1.3);const r=this.trackNode(this.ctx.createBufferSource());r.buffer=this.createNoiseBuffer(.9);const o=this.trackNode(this.ctx.createBiquadFilter());o.type="bandpass",o.frequency.setValueAtTime(650,i),o.frequency.exponentialRampToValueAtTime(140,i+.75),o.Q.value=1.4;const n=this.trackNode(this.ctx.createGain());n.gain.setValueAtTime(.001,i),n.gain.linearRampToValueAtTime(t*.4,i+.015),n.gain.exponentialRampToValueAtTime(.001,i+.85),r.connect(o),o.connect(n),n.connect(this.masterGain),r.start(i),r.stop(i+.9)}playDroneAndTension(e){if(!this.ctx||!this.isEnabled)return;const t=this.ctx.currentTime,i=Math.max(.2,10-e),a=[36.71,55,73.42],s=this.trackNode(this.ctx.createBiquadFilter());s.type="lowpass";const r=e<2?130:e<6?340:480;s.frequency.setValueAtTime(r,t),e<6.2&&s.frequency.exponentialRampToValueAtTime(860,t+Math.max(.2,6.2-e)),i>1.2&&s.frequency.exponentialRampToValueAtTime(180,t+i);const o=this.trackNode(this.ctx.createGain());o.gain.setValueAtTime(.001,t),o.gain.linearRampToValueAtTime(.22,t+.35),e<6.2&&o.gain.linearRampToValueAtTime(.32,t+Math.max(.4,6.2-e)),o.gain.exponentialRampToValueAtTime(.001,t+i),s.connect(o),o.connect(this.masterGain),a.forEach((n,w)=>{const d=this.trackNode(this.ctx.createOscillator());d.type=w===2?"sawtooth":"triangle",d.frequency.setValueAtTime(n,t),d.detune.setValueAtTime((w-1)*7,t),d.connect(s),d.start(t),d.stop(t+i+.05)})}playThunderCrack(e){if(!this.ctx||!this.isEnabled)return;const t=this.ctx.currentTime+e,i=this.trackNode(this.ctx.createBufferSource());i.buffer=this.createNoiseBuffer(1.6);const a=this.trackNode(this.ctx.createBiquadFilter());a.type="lowpass",a.frequency.setValueAtTime(2400,t),a.frequency.exponentialRampToValueAtTime(110,t+1.4);const s=this.trackNode(this.ctx.createGain());s.gain.setValueAtTime(.001,t),s.gain.linearRampToValueAtTime(.36,t+.03),s.gain.exponentialRampToValueAtTime(.001,t+1.5),i.connect(a),a.connect(s),s.connect(this.masterGain),i.start(t),i.stop(t+1.55)}playLogoChime(e){if(!this.ctx||!this.isEnabled)return;const t=this.ctx.currentTime+e;[293.66,440,587.33].forEach((a,s)=>{const r=this.trackNode(this.ctx.createOscillator()),o=this.trackNode(this.ctx.createGain());r.type="sine",r.frequency.setValueAtTime(a,t+s*.04),o.gain.setValueAtTime(.001,t+s*.04),o.gain.linearRampToValueAtTime(.11,t+s*.04+.04),o.gain.exponentialRampToValueAtTime(.001,t+2.1),r.connect(o),o.connect(this.masterGain),r.start(t+s*.04),r.stop(t+2.2)})}playNarration(e){this.voice??(this.voice=new Audio("/audio/narration.mp3")),this.voice.currentTime=e,this.voice.play().catch(()=>{})}scheduleScoreFrom(e){this.clearTimers(),this.stopAudioNodes(),this.playDroneAndTension(e),this.playNarration(e),e<.2&&this.playHeartbeat(.12-e),e<1.15&&this.playHeartbeat(Math.max(0,1.05-e)),e<2.1&&(this.playSubBassImpact(Math.max(0,2-e),.75),this.playThunderCrack(Math.max(0,2.04-e))),e<4.15&&(this.playSubBassImpact(Math.max(0,4.05-e),.85),this.playThunderCrack(Math.max(0,4.1-e))),e<6.35&&(this.playSubBassImpact(Math.max(0,6.2-e),.92),this.playLogoChime(Math.max(0,6.25-e))),e<8.95&&this.playThunderCrack(Math.max(0,8.85-e))}dispose(){if(this.disable(),this.ctx){try{this.ctx.close()}catch{}this.ctx=null}}}function De(f){for(let e=Oe.length-1;e>=0;e--){const t=Oe[e];if(f>=t.start)return t.caption||t.text}return""}const pt={uniforms:{tDiffuse:{value:null},uAberration:{value:.0015},uRadialBlur:{value:0}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float uAberration;
    uniform float uRadialBlur;
    varying vec2 vUv;

    void main() {
      vec2 dir = vUv - vec2(0.5);
      float dist = length(dir);
      vec2 offset = dir * uAberration * (0.4 + dist * 1.4);

      vec4 col = vec4(0.0);
      if (uRadialBlur > 0.001) {
        for (int i = 0; i < 6; i++) {
          float scale = 1.0 - uRadialBlur * (float(i) / 6.0) * dist;
          vec2 sampleUv = vec2(0.5) + dir * scale;
          float r = texture2D(tDiffuse, sampleUv + offset).r;
          float g = texture2D(tDiffuse, sampleUv).g;
          float b = texture2D(tDiffuse, sampleUv - offset).b;
          col += vec4(r, g, b, 1.0);
        }
        col /= 6.0;
      } else {
        float r = texture2D(tDiffuse, vUv + offset).r;
        float g = texture2D(tDiffuse, vUv).g;
        float b = texture2D(tDiffuse, vUv - offset).b;
        col = vec4(r, g, b, 1.0);
      }

      gl_FragColor = col;
    }
  `},dt=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,mt=`
  uniform float uTime;
  uniform float uOpen;
  uniform float uExplosion;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p *= 2.1;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 c = (vUv - 0.5) * 2.0;
    float r = length(c);
    float angle = atan(c.y, c.x);

    float swirl = angle + (1.3 - r) * 4.2 - uTime * 0.9;
    vec2 wUv = vec2(cos(swirl), sin(swirl)) * r * 2.4;
    float n1 = fbm(wUv + vec2(uTime * 0.25, -uTime * 0.18));
    float n2 = fbm(wUv * 1.9 - vec2(uTime * 0.3, uTime * 0.2));
    float energy = smoothstep(0.24, 0.9, n1 * 0.6 + n2 * 0.55);

    vec3 obsidian = vec3(0.015, 0.02, 0.03);
    vec3 navy = vec3(0.03, 0.07, 0.18);
    vec3 emerald = vec3(0.0, 0.72, 0.58);
    vec3 violet = vec3(0.45, 0.20, 0.85);
    vec3 gold = vec3(0.78, 0.64, 0.35);

    float horizon = smoothstep(0.46, 0.84, r) * smoothstep(1.0, 0.74, r);
    float innerAbyss = smoothstep(0.06, 0.56, r);
    float outerFade = 1.0 - smoothstep(0.74, 1.0, r);

    vec3 col = mix(obsidian, navy * 0.6, innerAbyss * 0.7);
    col += emerald * pow(energy, 2.0) * horizon * 1.55;
    col += violet * pow(n2, 2.6) * horizon * (0.5 + uExplosion * 0.8);
    col += gold * exp(-abs(r - 0.83) * 26.0) * 0.75;

    float rim = exp(-abs(r - 0.79) * 22.0) * (0.75 + 0.25 * sin(angle * 8.0 + uTime * 2.2));
    col += emerald * rim * 1.1;

    float alpha = clamp((innerAbyss * 0.88 + horizon) * outerFade * uOpen, 0.0, 0.98);
    gl_FragColor = vec4(col, alpha);
  }
`,vt=`
  attribute vec3 aTarget;
  attribute vec3 aColor;
  attribute float aSize;
  uniform float uAssemble;
  uniform float uTime;
  uniform float uOpacity;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vColor = aColor;
    vAlpha = uOpacity;

    // Swirl offset while converging
    float arc = (1.0 - uAssemble) * 3.4;
    float s = sin(arc + position.x * 0.15);
    float c = cos(arc + position.y * 0.15);
    vec3 startSwirled = vec3(
      position.x * c - position.z * s,
      position.y + sin(uTime * 1.8 + position.x) * 0.25 * (1.0 - uAssemble),
      position.x * s + position.z * c
    );

    vec3 pos = mix(startSwirled, aTarget, smoothstep(0.0, 1.0, uAssemble));
    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = aSize * (280.0 / max(1.0, -mvPosition.z));
    gl_Position = projectionMatrix * mvPosition;
  }
`,gt=`
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vec2 d = gl_PointCoord - vec2(0.5);
    float dist = length(d);
    if (dist > 0.5) discard;
    float glow = pow(1.0 - dist * 2.0, 1.8);
    gl_FragColor = vec4(vColor * (0.9 + glow * 0.6), glow * vAlpha);
  }
`;function xt(f){const e=document.createElement("canvas");e.width=960,e.height=240;const t=e.getContext("2d");t.clearRect(0,0,e.width,e.height),t.fillStyle="#ffffff",t.textAlign="center",t.textBaseline="middle",t.font='700 116px "Cormorant Garamond", Georgia, serif',t.fillText("INSPIRIA 6.0",e.width/2,e.height/2);const i=t.getImageData(0,0,e.width,e.height).data,a=f?6:4,s=f?.0052:.0086,r=f?.0052:.0086,o=[],n=[],w=[],d=[],x=new y("#00B894"),A=new y("#C5A45A"),C=new y("#D5DCDA");for(let P=0;P<e.height;P+=a)for(let E=0;E<e.width;E+=a)if(i[(P*e.width+E)*4+3]>110){const se=(E-e.width/2)*s,ie=-(P-e.height/2)*r+.15,h=(Math.random()-.5)*.16;o.push(se,ie,h);const m=Math.random()*Math.PI*2,S=3.5+Math.random()*8.5;n.push(Math.cos(m)*S,(Math.random()-.5)*7.5,Math.sin(m)*S-2);const v=E>e.width*.68?A.clone().lerp(C,Math.random()*.3):Math.random()>.35?x.clone().lerp(C,Math.random()*.35):A;w.push(v.r,v.g,v.b),d.push(f?.11+Math.random()*.08:.09+Math.random()*.07)}return{count:o.length/3,starts:new Float32Array(n),targets:new Float32Array(o),colors:new Float32Array(w),sizes:new Float32Array(d)}}const Tt=({onComplete:f})=>{const e=b.useRef(null),t=b.useRef(null),i=b.useRef(null),a=b.useRef(null),s=b.useRef(null),r=b.useRef(null),o=b.useRef(null),n=b.useRef(null),w=b.useRef(!1),[d,x]=b.useState(!1),[A,C]=b.useState(""),[P,E]=b.useState(!1),L=b.useCallback(()=>{w.current||(w.current=!0,E(!0),n.current&&n.current.disable(),setTimeout(()=>{f==null||f()},380))},[f]),se=()=>{const h=n.current;if(h)if(d)h.disable(),x(!1);else{const m=o.current?o.current.time():0,S=h.enable(m);x(S)}},ie=()=>{o.current&&o.current.kill(),L()};return b.useEffect(()=>{const h=e.current;if(!h)return;const m=window.innerWidth<768,S=new ft;n.current=S;const l={camZ:23,camShake:0,sparkScale:.02,sparkOpacity:0,explosion:0,fractureOpacity:0,lightningOpacity:0,portalOpen:0,portalScale:.4,vortexSpeed:1,vortexOpacity:0,logoAssemble:0,logoParticlesOpacity:0,logoTextOpacity:0,storyOpacity:0,aberration:.001,radialBlur:0,bloomStrength:.8,masterOpacity:1};let v,R,ae=null;const M=new qe;M.background=new y("#020306"),M.fog=new Xe("#03060a",.035);const O=new Ye(54,h.clientWidth/Math.max(1,h.clientHeight),.1,120);O.position.set(0,0,l.camZ);try{v=new Ze({antialias:!m,powerPreference:"high-performance",alpha:!1}),v.setPixelRatio(Math.min(window.devicePixelRatio||1,m?1.35:1.75)),v.setSize(h.clientWidth,h.clientHeight),v.toneMapping=Ke,v.toneMappingExposure=1.15,h.appendChild(v.domElement),R=new ct(v),R.addPass(new ut(M,O));const _=new F(new T(m?h.clientWidth*.5:h.clientWidth,m?h.clientHeight*.5:h.clientHeight),.85,.55,.2);R.addPass(_);const oe=new ze(pt);R.addPass(oe);const Fe=new $e("#AEB7B5",.45),de=new ue("#00B894",5,35);de.position.set(0,0,4);const me=new ue("#7C3AED",3.5,32);me.position.set(-5,3,2);const ve=new ue("#C5A45A",3.5,32);ve.position.set(5,-2.5,3),M.add(Fe,de,me,ve);const re=new Re,ge=new z(new Be(.18,24,24),new te({color:"#00B894",transparent:!0,opacity:0})),xe=new z(new Be(.55,24,24),new te({color:"#C5A45A",transparent:!0,opacity:0,blending:H}));re.add(ge,xe),M.add(re);const Le=[{color:"#00B894",radius:1.6,rot:[.4,.3,0]},{color:"#7C3AED",radius:2.1,rot:[-.5,.4,.2]},{color:"#C5A45A",radius:2.6,rot:[.2,-.6,.4]}].map(u=>{const p=new z(new ke(u.radius,.032,12,m?48:84),new te({color:u.color,transparent:!0,opacity:0,blending:H}));return p.rotation.set(...u.rot),M.add(p),p}),Q=new Re,q={uTime:{value:0},uOpen:{value:0},uExplosion:{value:0}},je=new z(new Je(3.2,m?64:96),new k({vertexShader:dt,fragmentShader:mt,uniforms:q,transparent:!0,depthWrite:!1}));Q.add(je);const Ge=[{r:3.35,tube:.07,color:"#063D32",emissive:"#00B894",speed:.35},{r:2.95,tube:.035,color:"#C5A45A",emissive:"#C5A45A",speed:-.55},{r:2.55,tube:.025,color:"#AEB7B5",emissive:"#7C3AED",speed:.72}].map(u=>{const p=new z(new ke(u.r,u.tube,14,m?64:100),new et({color:u.color,emissive:u.emissive,emissiveIntensity:.65,metalness:.9,roughness:.22,transparent:!0,opacity:0}));return p.userData.speed=u.speed,Q.add(p),p});M.add(Q);const ne=m?1400:3600,X=new Float32Array(ne*3),Y=new Float32Array(ne*3),be=[new y("#00B894"),new y("#7C3AED"),new y("#C5A45A"),new y("#AEB7B5")];for(let u=0;u<ne;u++){const p=Math.random()*Math.PI*2,$=1.2+Math.random()*11.5,N=(Math.random()-.5)*28;X[u*3]=Math.cos(p)*$,X[u*3+1]=Math.sin(p)*$,X[u*3+2]=N;const j=be[u%be.length];Y[u*3]=j.r,Y[u*3+1]=j.g,Y[u*3+2]=j.b}const D=new he;D.setAttribute("position",new V(X,3)),D.setAttribute("color",new V(Y,3));const le=new tt({size:m?.085:.065,vertexColors:!0,transparent:!0,opacity:0,blending:H,depthWrite:!1}),ye=new Ee(D,le);M.add(ye);const Z=xt(m),U=new he;U.setAttribute("position",new V(Z.starts,3)),U.setAttribute("aTarget",new V(Z.targets,3)),U.setAttribute("aColor",new V(Z.colors,3)),U.setAttribute("aSize",new V(Z.sizes,1));const K={uAssemble:{value:0},uTime:{value:0},uOpacity:{value:0}},Te=new k({vertexShader:vt,fragmentShader:gt,uniforms:K,transparent:!0,depthWrite:!1,blending:H}),ce=new Ee(U,Te);ce.position.set(0,0,1.4);const we=()=>ce.scale.setScalar(Math.min(1,O.aspect*(m?1.2:.75)));we(),M.add(ce);const B=_e.timeline({onUpdate:()=>{const u=B.time();C(De(u)),r.current&&(r.current.style.transform=`scaleX(${Math.min(1,u/10)})`),t.current&&(t.current.style.opacity=String(l.masterOpacity)),i.current&&(i.current.style.opacity=String(l.fractureOpacity)),a.current&&(a.current.style.opacity=String(l.logoTextOpacity)),s.current&&(s.current.style.opacity=String(l.storyOpacity))},onComplete:L});o.current=B,B.to(l,{sparkOpacity:1,sparkScale:.45,camZ:17.5,duration:2,ease:"power1.inOut"},0),B.to(l,{explosion:1,fractureOpacity:.95,lightningOpacity:1,vortexOpacity:.9,vortexSpeed:4.5,aberration:.011,radialBlur:.14,camShake:.22,bloomStrength:1.45,camZ:9.2,duration:1.1,ease:"power3.out"},2).to(l,{fractureOpacity:.25,lightningOpacity:.15,aberration:.004,radialBlur:.06,camShake:.06,duration:.9,ease:"power2.out"},3.1),B.to(l,{sparkOpacity:0,portalOpen:1,portalScale:1.05,vortexSpeed:3.2,bloomStrength:1.25,camShake:.16,camZ:6.8,duration:1.2,ease:"power3.out"},4).to(l,{camShake:0,aberration:.002,radialBlur:.02,bloomStrength:.95,duration:.8,ease:"power2.out"},5.2),B.to(l,{logoParticlesOpacity:1,logoAssemble:1,vortexSpeed:1.4,duration:1.45,ease:"power3.inOut"},6).to(l,{logoTextOpacity:1,logoParticlesOpacity:.28,bloomStrength:1.15,duration:.85,ease:"power2.out"},7.35),B.to(l,{storyOpacity:1,duration:.55,ease:"power2.out"},8.5).to(l,{portalScale:2.8,camZ:1.8,radialBlur:.12,aberration:.008,logoTextOpacity:0,logoParticlesOpacity:0,storyOpacity:0,masterOpacity:0,duration:.95,ease:"power3.in"},9.05);const Ae=new Ue,Ce=()=>{ae=requestAnimationFrame(Ce);const u=Math.min(Ae.getDelta(),.05),p=Ae.getElapsedTime(),$=1+Math.sin(p*6.2)*.15;re.scale.setScalar(l.sparkScale*$),ge.material.opacity=l.sparkOpacity,xe.material.opacity=l.sparkOpacity*.45,Le.forEach((g,G)=>{const He=.4+l.explosion*(2.2+G*1.1);g.scale.setScalar(He),g.rotation.z+=u*(.8+G*.3),g.material.opacity=l.explosion*Math.max(0,1-l.portalOpen*.75)*.72}),q.uTime.value=p,q.uOpen.value=l.portalOpen,q.uExplosion.value=l.explosion,Q.scale.setScalar(l.portalScale*(m?.68:1)),Ge.forEach((g,G)=>{g.material.opacity=l.portalOpen*.9,g.rotation.z+=u*g.userData.speed,g.rotation.x=Math.sin(p*.4+G)*.18,g.rotation.y=Math.cos(p*.35+G)*.2}),le.opacity=l.vortexOpacity,ye.rotation.z+=u*.18*l.vortexSpeed;const N=D.attributes.position.array;for(let g=2;g<N.length;g+=3)N[g]+=u*3.5*l.vortexSpeed,N[g]>14&&(N[g]=-14);D.attributes.position.needsUpdate=!0,K.uAssemble.value=l.logoAssemble,K.uTime.value=p,K.uOpacity.value=l.logoParticlesOpacity;const j=(Math.random()-.5)*l.camShake,Ie=(Math.random()-.5)*l.camShake;O.position.set(j,Ie,l.camZ),_.strength=l.bloomStrength,oe.uniforms.uAberration.value=l.aberration,oe.uniforms.uRadialBlur.value=l.radialBlur,R.render()};Ce();const Me=()=>{if(!h||!v||!R)return;const u=h.clientWidth,p=Math.max(1,h.clientHeight);O.aspect=u/p,O.updateProjectionMatrix(),v.setSize(u,p),R.setSize(u,p),we()};return window.addEventListener("resize",Me),()=>{window.removeEventListener("resize",Me),ae&&cancelAnimationFrame(ae),B.kill(),S.dispose(),D.dispose(),le.dispose(),U.dispose(),Te.dispose(),R.dispose(),v.dispose(),v.domElement.parentNode===h&&h.removeChild(v.domElement)}}catch{const _=_e.timeline({onUpdate:()=>C(De(_.time())),onComplete:L});return o.current=_,_.to(a.current,{opacity:1,duration:1.5},6).to(s.current,{opacity:1,duration:.7},8.5).to(t.current,{opacity:0,duration:.7},9.3),()=>{_.kill(),S.dispose()}}},[L]),c.jsxs("div",{ref:t,className:`fixed inset-0 z-[100] bg-[#020306] overflow-hidden select-none transition-opacity duration-300 ${P?"opacity-0 pointer-events-none":"opacity-100"}`,"aria-label":"INSPIRIA 6.0 Opening Sequence",children:[c.jsx("div",{ref:e,className:"absolute inset-0 w-full h-full"}),c.jsx("div",{ref:i,className:"absolute inset-0 pointer-events-none opacity-0 mix-blend-screen",children:c.jsxs("svg",{viewBox:"0 0 1440 900",className:"w-full h-full",preserveAspectRatio:"none",children:[c.jsxs("defs",{children:[c.jsxs("linearGradient",{id:"boltEmerald",x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[c.jsx("stop",{offset:"0%",stopColor:"#00B894",stopOpacity:"0"}),c.jsx("stop",{offset:"50%",stopColor:"#00B894",stopOpacity:"0.95"}),c.jsx("stop",{offset:"100%",stopColor:"#C5A45A",stopOpacity:"0"})]}),c.jsxs("linearGradient",{id:"boltViolet",x1:"100%",y1:"0%",x2:"0%",y2:"100%",children:[c.jsx("stop",{offset:"0%",stopColor:"#7C3AED",stopOpacity:"0"}),c.jsx("stop",{offset:"50%",stopColor:"#A78BFA",stopOpacity:"0.9"}),c.jsx("stop",{offset:"100%",stopColor:"#00B894",stopOpacity:"0"})]})]}),c.jsx("path",{d:"M 140 80 L 420 260 L 380 310 L 720 450 L 670 500 L 1060 720 L 1310 830",fill:"none",stroke:"url(#boltEmerald)",strokeWidth:"2.5"}),c.jsx("path",{d:"M 1290 90 L 960 280 L 1010 340 L 720 450 L 770 510 L 410 730 L 170 860",fill:"none",stroke:"url(#boltViolet)",strokeWidth:"2.2"}),c.jsx("path",{d:"M 720 0 L 700 220 L 745 270 L 720 450 L 690 640 L 735 710 L 720 900",fill:"none",stroke:"#C5A45A",strokeOpacity:"0.55",strokeWidth:"1.6"})]})}),c.jsxs("div",{ref:a,className:"absolute inset-0 flex flex-col items-center justify-center pointer-events-none opacity-0 px-4 text-center",children:[c.jsx("p",{className:"text-[10px] sm:text-xs uppercase tracking-[0.42em] text-[#00B894] font-semibold mb-3 drop-shadow-[0_0_16px_rgba(0,184,148,0.8)]",children:"TPC-PCE Presents"}),c.jsxs("h1",{className:"font-display font-bold whitespace-nowrap text-[clamp(2.1rem,11vw,6.8rem)] leading-none tracking-[0.06em] text-silver-gradient drop-shadow-[0_0_40px_rgba(0,184,148,0.45)]",children:["INSPIRIA"," ",c.jsx("span",{className:"text-gold-gradient drop-shadow-[0_0_32px_rgba(197,164,90,0.6)]",children:"6.0"})]})]}),c.jsx("div",{ref:s,className:"absolute inset-x-0 bottom-[26%] sm:bottom-[24%] flex justify-center pointer-events-none opacity-0 px-4 text-center",children:c.jsx("p",{className:"text-xs sm:text-sm md:text-base uppercase tracking-[0.44em] text-[#F2E2B6] font-semibold drop-shadow-[0_0_24px_rgba(197,164,90,0.65)]",children:"YOUR STORY BEGINS HERE."})}),c.jsxs("div",{className:"absolute top-4 sm:top-6 left-4 sm:left-6 right-4 sm:right-6 z-20 flex items-center justify-between gap-3",children:[c.jsxs("button",{type:"button",onClick:se,className:`inline-flex items-center gap-2 px-4 py-2 rounded-full text-[11px] uppercase tracking-[0.18em] font-semibold transition-all duration-300 backdrop-blur-md border ${d?"bg-[#063D32]/85 border-[#00B894] text-white shadow-[0_0_20px_rgba(0,184,148,0.4)]":"bg-[#050707]/80 border-[#C5A45A]/65 text-[#F2E2B6] hover:bg-[#02251F] shadow-[0_0_22px_rgba(197,164,90,0.28)]"}`,children:[d?c.jsx(it,{className:"w-3.5 h-3.5 text-[#00B894]"}):c.jsx(at,{className:"w-3.5 h-3.5 text-[#C5A45A]"}),c.jsx("span",{children:d?"Sound On":"Enable Sound"})]}),c.jsxs("button",{type:"button",onClick:ie,className:"inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#050707]/80 hover:bg-[#02251F]/90 border border-[#AEB7B5]/35 hover:border-[#C5A45A]/70 text-[#D5DCDA] hover:text-white text-[11px] uppercase tracking-[0.18em] font-semibold transition-all duration-300 backdrop-blur-md",children:[c.jsx("span",{children:"Skip Intro"}),c.jsx(st,{className:"w-3.5 h-3.5 text-[#C5A45A]"})]})]}),c.jsx("div",{className:"absolute bottom-8 sm:bottom-10 inset-x-0 px-4 flex justify-center pointer-events-none z-20",children:A&&c.jsx("div",{className:"px-5 py-2.5 rounded-full bg-[#050707]/80 border border-[#C5A45A]/25 backdrop-blur-md max-w-xl text-center",children:c.jsx("p",{className:"text-xs sm:text-sm tracking-[0.08em] text-[#D5DCDA] font-medium",children:A})})}),c.jsx("div",{className:"absolute bottom-0 left-0 right-0 h-[2px] bg-white/10 z-20",children:c.jsx("div",{ref:r,className:"h-full origin-left scale-x-0 bg-gradient-to-r from-[#00B894] via-[#C5A45A] to-[#00B894]"})})]})};export{Tt as CinematicIntro};
