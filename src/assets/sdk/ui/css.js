(function($) {    

    $.anwidget("an.CSS", {
        options: {
			'visible': false
        },
		_attrs: ['href'],
		getAttributes: function() {
			return this._attrs;
		},
		getCreateString: function() {			
			return "<link rel='stylesheet'>";
		},
		applyAttributes: function($el, force) {
			var _this = this;
			var props = this.getProperties();
			var attrs = this.getAttributes();
			$.each(attrs, function(k, v) {
				if(force || _this._dirty[v]) {
					_this._dirty[v] = false;
					var path = _this._options[v];
					if (v == 'href') path = window['htmlroot'] + path;
					$el.prop(v, path);
				}
			});
			if(force || _this._dirty["value"]) {
				$el.val(this._options["value"]);
				this._dirty["value"] = false;
			}							
		}    
	});   
})(jQuery);