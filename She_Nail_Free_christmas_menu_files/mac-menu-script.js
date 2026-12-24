/* js public
-- coder LTP MAC 
----------------------------------*/
var MAC = MAC || {};
(function($){
    // USE STRICT
    "use strict";
    var $window = $(window);
    var $document = $(document);
    MAC.documentOnReady = {
        init: function(){
            MAC.documentOnReady.linkMacMenuServices();
            MAC.documentOnReady.collapse();
            MAC.documentOnReady.toggleDualPrice();
            MAC.documentOnReady.scrollBarTable();
            if (window.elementorFrontend && elementorFrontend.hooks) {
                elementorFrontend.hooks.addAction('frontend/element_ready/module_mac_menu.default', function($scope){
                    MAC.documentOnReady.collapse();
                });
            }
        },
        collapse: function() {
            document.querySelectorAll(".mac-collapse-wrap").forEach(wrapper => {
                const items = wrapper.querySelectorAll(":scope > div");
                // Tự mở item đầu tiên nếu có class
                if (
                    wrapper.classList.contains("mac-collapse-show-first-item") &&
                    items.length
                ) {
                    items[0].classList.add("active");
                }
                items.forEach(item => {
                    const trigger = item.querySelector(":scope > div:first-child");
                    if (!trigger) return;
                    trigger.addEventListener("click", function() {
                        const isActive = item.classList.contains("active");
                        items.forEach(i => i.classList.remove("active"));
                        if (!isActive) {
                            item.classList.add("active");
                        }
                    });

                });

            });
            

        },
        linkMacMenuServices: function() {
            function initializeSmoothScroll() {
                var links = document.querySelectorAll("nav a");
                links.forEach(function(link) {
                    link.addEventListener("click", function(event) {
                        handleLinkClick(event, this.hash);
                    });
                    link.addEventListener("touchstart", function(event) {
                        handleLinkClick(event, this.hash);
                    });
                });
            }
            function handleLinkClick(event, targetId) {
                if (targetId) {
                    var anchor = document.querySelector(targetId);
                    if (anchor) {
                        event.preventDefault();
                        runScroll(targetId, 800);
                    }
                }
            }
            function runScroll(targetIdPage, time) {
                var headerWrap = document.getElementById("jet-theme-core-header");
                var header = headerWrap.querySelector(".jet-sticky-section");
                //var header = document.getElementById("jet-theme-core-header");
                var headerHeight = header ? header.offsetHeight : 0;
                var anchor = document.querySelector(targetIdPage);
                if (anchor) {
                    var style = window.getComputedStyle(anchor);
                    var marginTop = parseInt(style.marginTop) || 40;
                    var scrollPosition = anchor.getBoundingClientRect().top + window.pageYOffset - headerHeight - marginTop;
                    var currentPosition = window.pageYOffset;
                    var distance = scrollPosition - currentPosition;
                    var duration = time;
                    var start = null;

                    function smoothScroll(timestamp) {
                        if (!start) start = timestamp;
                        var progress = timestamp - start;
                        var r = progress / duration;
                        var move = currentPosition + distance * r;
                        window.scrollTo(0, move);
                        if (progress < duration) {
                            window.requestAnimationFrame(smoothScroll);
                        } else {
                            window.scrollTo(0, scrollPosition);
                        }
                    }
                    window.requestAnimationFrame(smoothScroll);
                }
            }
            function handlePageLoad() {
                var targetPageId = window.location.hash;
                if (targetPageId) {
                    runScroll(targetPageId, 0);
                }
                initializeSmoothScroll();
            }
            document.addEventListener("DOMContentLoaded", function() {
                window.addEventListener('hashchange', handlePageLoad);
                var jsMenuDefault = document.querySelectorAll(".mac-menu-services-js-default");
                if(jsMenuDefault.length > 0) {
                    handlePageLoad();
                }
            });
            window.addEventListener("load", function() {
                var jsMenuDefault = document.querySelectorAll(".mac-menu-services-js-default");
                if(jsMenuDefault.length > 0) {
                    handlePageLoad();
                    window.addEventListener("resize", function() {
                        handlePageLoad();
                    });
                }
            });
        },
        scrollBarTable: function() {
            function checkTableOverflow() {
                document.querySelectorAll(".module-category").forEach(category => {
                    const tables = category.querySelectorAll("table");
                
                    tables.forEach(table => {
                        const container = table.parentElement;
                        if (table.scrollWidth > container.clientWidth) {
                            table.classList.add("table-scroll-active");
                        } else {
                            table.classList.remove("table-scroll-active");
                        }
                    });
                });
            }
            checkTableOverflow();
            window.addEventListener("resize", checkTableOverflow);
        },

        toggleDualPrice: function () {
            const wraps = document.querySelectorAll('.mac-menu-toggle-dp-wrap');
        
            wraps.forEach(wrap => {
                const input = wrap.querySelector('.mac-menu-toggle-dp-input');
                if (!input) return;
            
                const categories = wrap.parentElement.querySelectorAll('.module-category');
        
                /* =========================
                   1. SIMPLE NORMALIZE (chỉ set =1)
                ========================== */
                const normalizeTable = (table) => {
                    if (table.dataset.normalized) return;
        
                    table.querySelectorAll('td').forEach(td => {
                        if (td.closest('.module-category-item__desc-row')) {
                            return;
                        }
                        if (td.hasAttribute('colspan')) {
                            td.setAttribute('colspan', '1');
                        }
                        if (td.hasAttribute('rowspan')) {
                            td.setAttribute('rowspan', '1');
                        }
                    });
        
                    table.dataset.normalized = 'true';
                };
        
                // apply normalize (1 lần)
                categories.forEach(cat => {
                    cat.querySelectorAll('table').forEach(table => {
                        normalizeTable(table);
                    });
                });
        
                /* =========================
                   2. TOGGLE LOGIC
                ========================== */
                const update = () => {
                    if (input.checked) {
                        wrap.classList.add('is-card');
                    } else {
                        wrap.classList.remove('is-card');
                    }
                };
        
                /* =========================
                   INIT
                ========================== */
                update();
                input.addEventListener('change', update);
            });
        }
    };
    MAC.documentOnLoad = {
        init: function() {
        }
    };

    $document.ready( MAC.documentOnReady.init );
    $window.on('load', MAC.documentOnLoad.init );
})(jQuery);





