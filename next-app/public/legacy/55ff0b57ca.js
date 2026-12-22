WebFontConfig ={
					google:{
						families: [ 'DM+Sans::latin', 'DM+Sans:600,regular:latin', 'DM+Sans::latin', 'DM+Sans::latin&display=swap' ]
					}
				};

				(function(){
					var wf   = document.createElement('script');
					wf.src   = '//ajax.googleapis.com/ajax/libs/webfont/1/webfont.js';
					wf.type  = 'text/javascript';
					wf.defer = 'true';
					var s = document.getElementsByTagName('script')[0];
					s.parentNode.insertBefore(wf, s);
				})();