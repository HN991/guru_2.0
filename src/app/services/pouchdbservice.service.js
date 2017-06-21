"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
var core_1 = require("@angular/core");
var PouchDB = require("pouchdb");
var PouchDBService = (function () {
    function PouchDBService(zone) {
        this.zone = zone;
        this.listener = new core_1.EventEmitter();
        if (!this.isInstantiated) {
            this.database = new PouchDB("smartbook");
            this.isInstantiated = true;
        }
    }
    PouchDBService.prototype.fetch = function () {
        return this.database.allDocs({ include_docs: true });
    };
    PouchDBService.prototype.get = function (id) {
        return this.database.get(id);
    };
    PouchDBService.prototype.put = function (id, document) {
        var _this = this;
        document._id = id;
        document.user = "1";
        return this.get(id).then(function (result) {
            document._rev = result._rev;
            return _this.database.put(document);
        }, function (error) {
            if (error.status == "404") {
                return _this.database.put(document);
            }
            else {
                return new Promise(function (resolve, reject) {
                    reject(error);
                });
            }
        });
    };
    PouchDBService.prototype.sync = function (remote) {
        var _this = this;
        var remoteDatabase = new PouchDB(remote);
        this.database.sync(remoteDatabase, {
            live: true
        }).on("change", function (change) {
            _this.listener.emit(change);
        });
    };
    PouchDBService.prototype.getChangeListener = function () {
        return this.listener;
    };
    PouchDBService.prototype.init = function () {
        var _this = this;
        this.sync("http://localhost:5984/smartbook");
        this.getChangeListener().subscribe(function (data) {
            for (var i = 0; i < data.change.docs.length; i++) {
                _this.zone.run(function () {
                });
            }
        });
    };
    return PouchDBService;
}());
PouchDBService = __decorate([
    core_1.Injectable(),
    __metadata("design:paramtypes", [core_1.NgZone])
], PouchDBService);
exports.PouchDBService = PouchDBService;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicG91Y2hkYnNlcnZpY2Uuc2VydmljZS5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbInBvdWNoZGJzZXJ2aWNlLnNlcnZpY2UudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7QUFBQSxzQ0FBaUU7QUFDakUsaUNBQW1DO0FBR25DLElBQWEsY0FBYztJQUt6Qix3QkFBMkIsSUFBVztRQUFYLFNBQUksR0FBSixJQUFJLENBQU87UUFGOUIsYUFBUSxHQUFzQixJQUFJLG1CQUFZLEVBQUUsQ0FBQztRQUd2RCxFQUFFLENBQUEsQ0FBQyxDQUFDLElBQUksQ0FBQyxjQUFjLENBQUMsQ0FBQyxDQUFDO1lBQ3RCLElBQUksQ0FBQyxRQUFRLEdBQUcsSUFBSSxPQUFPLENBQUMsV0FBVyxDQUFDLENBQUM7WUFDekMsSUFBSSxDQUFDLGNBQWMsR0FBRyxJQUFJLENBQUM7UUFDL0IsQ0FBQztJQUNILENBQUM7SUFFTSw4QkFBSyxHQUFaO1FBQ0UsTUFBTSxDQUFDLElBQUksQ0FBQyxRQUFRLENBQUMsT0FBTyxDQUFDLEVBQUMsWUFBWSxFQUFFLElBQUksRUFBQyxDQUFDLENBQUM7SUFDckQsQ0FBQztJQUVNLDRCQUFHLEdBQVYsVUFBVyxFQUFVO1FBQ25CLE1BQU0sQ0FBQyxJQUFJLENBQUMsUUFBUSxDQUFDLEdBQUcsQ0FBQyxFQUFFLENBQUMsQ0FBQztJQUMvQixDQUFDO0lBRU0sNEJBQUcsR0FBVixVQUFXLEVBQVUsRUFBRSxRQUFhO1FBQXBDLGlCQWVDO1FBZEMsUUFBUSxDQUFDLEdBQUcsR0FBRyxFQUFFLENBQUM7UUFDbEIsUUFBUSxDQUFDLElBQUksR0FBRyxHQUFHLENBQUM7UUFDcEIsTUFBTSxDQUFDLElBQUksQ0FBQyxHQUFHLENBQUMsRUFBRSxDQUFDLENBQUMsSUFBSSxDQUFDLFVBQUEsTUFBTTtZQUMzQixRQUFRLENBQUMsSUFBSSxHQUFHLE1BQU0sQ0FBQyxJQUFJLENBQUM7WUFDNUIsTUFBTSxDQUFDLEtBQUksQ0FBQyxRQUFRLENBQUMsR0FBRyxDQUFDLFFBQVEsQ0FBQyxDQUFDO1FBQ3ZDLENBQUMsRUFBRSxVQUFBLEtBQUs7WUFDSixFQUFFLENBQUEsQ0FBQyxLQUFLLENBQUMsTUFBTSxJQUFJLEtBQUssQ0FBQyxDQUFDLENBQUM7Z0JBQ3ZCLE1BQU0sQ0FBQyxLQUFJLENBQUMsUUFBUSxDQUFDLEdBQUcsQ0FBQyxRQUFRLENBQUMsQ0FBQztZQUN2QyxDQUFDO1lBQUMsSUFBSSxDQUFDLENBQUM7Z0JBQ0osTUFBTSxDQUFDLElBQUksT0FBTyxDQUFDLFVBQUMsT0FBTyxFQUFFLE1BQU07b0JBQy9CLE1BQU0sQ0FBQyxLQUFLLENBQUMsQ0FBQztnQkFDbEIsQ0FBQyxDQUFDLENBQUM7WUFDUCxDQUFDO1FBQ0wsQ0FBQyxDQUFDLENBQUM7SUFDTCxDQUFDO0lBRU0sNkJBQUksR0FBWCxVQUFZLE1BQWM7UUFBMUIsaUJBT0M7UUFOQyxJQUFJLGNBQWMsR0FBRyxJQUFJLE9BQU8sQ0FBQyxNQUFNLENBQUMsQ0FBQztRQUN6QyxJQUFJLENBQUMsUUFBUSxDQUFDLElBQUksQ0FBQyxjQUFjLEVBQUU7WUFDL0IsSUFBSSxFQUFFLElBQUk7U0FDYixDQUFDLENBQUMsRUFBRSxDQUFDLFFBQVEsRUFBRSxVQUFBLE1BQU07WUFDbEIsS0FBSSxDQUFDLFFBQVEsQ0FBQyxJQUFJLENBQUMsTUFBTSxDQUFDLENBQUM7UUFDL0IsQ0FBQyxDQUFDLENBQUM7SUFDTCxDQUFDO0lBRU0sMENBQWlCLEdBQXhCO1FBQ0UsTUFBTSxDQUFDLElBQUksQ0FBQyxRQUFRLENBQUM7SUFDdkIsQ0FBQztJQUVNLDZCQUFJLEdBQVg7UUFBQSxpQkFTQztRQVJHLElBQUksQ0FBQyxJQUFJLENBQUMsaUNBQWlDLENBQUMsQ0FBQztRQUM3QyxJQUFJLENBQUMsaUJBQWlCLEVBQUUsQ0FBQyxTQUFTLENBQUMsVUFBQSxJQUFJO1lBQ3JDLEdBQUcsQ0FBQSxDQUFDLElBQUksQ0FBQyxHQUFHLENBQUMsRUFBRSxDQUFDLEdBQUcsSUFBSSxDQUFDLE1BQU0sQ0FBQyxJQUFJLENBQUMsTUFBTSxFQUFFLENBQUMsRUFBRSxFQUFFLENBQUM7Z0JBQzlDLEtBQUksQ0FBQyxJQUFJLENBQUMsR0FBRyxDQUFDO2dCQUVkLENBQUMsQ0FBQyxDQUFDO1lBQ1AsQ0FBQztRQUNMLENBQUMsQ0FBQyxDQUFDO0lBQ0wsQ0FBQztJQUVILHFCQUFDO0FBQUQsQ0FBQyxBQTdERCxJQTZEQztBQTdEWSxjQUFjO0lBRDFCLGlCQUFVLEVBQUU7cUNBTXFCLGFBQU07R0FMM0IsY0FBYyxDQTZEMUI7QUE3RFksd0NBQWMiLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBOZ1pvbmUsIEluamVjdGFibGUsIEV2ZW50RW1pdHRlciB9IGZyb20gJ0Bhbmd1bGFyL2NvcmUnO1xuaW1wb3J0ICogYXMgUG91Y2hEQiBmcm9tICdwb3VjaGRiJztcblxuQEluamVjdGFibGUoKVxuZXhwb3J0IGNsYXNzIFBvdWNoREJTZXJ2aWNlIHtcbiAgcHJpdmF0ZSBpc0luc3RhbnRpYXRlZDogYm9vbGVhbjtcbiAgcHJpdmF0ZSBkYXRhYmFzZTogYW55O1xuICBwcml2YXRlIGxpc3RlbmVyOiBFdmVudEVtaXR0ZXI8YW55PiA9IG5ldyBFdmVudEVtaXR0ZXIoKTtcblxuICBwdWJsaWMgY29uc3RydWN0b3IocHJpdmF0ZSB6b25lOk5nWm9uZSkge1xuICAgIGlmKCF0aGlzLmlzSW5zdGFudGlhdGVkKSB7XG4gICAgICAgIHRoaXMuZGF0YWJhc2UgPSBuZXcgUG91Y2hEQihcInNtYXJ0Ym9va1wiKTtcbiAgICAgICAgdGhpcy5pc0luc3RhbnRpYXRlZCA9IHRydWU7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIGZldGNoKCkge1xuICAgIHJldHVybiB0aGlzLmRhdGFiYXNlLmFsbERvY3Moe2luY2x1ZGVfZG9jczogdHJ1ZX0pO1xuICB9XG5cbiAgcHVibGljIGdldChpZDogc3RyaW5nKSB7XG4gICAgcmV0dXJuIHRoaXMuZGF0YWJhc2UuZ2V0KGlkKTtcbiAgfVxuXG4gIHB1YmxpYyBwdXQoaWQ6IHN0cmluZywgZG9jdW1lbnQ6IGFueSkge1xuICAgIGRvY3VtZW50Ll9pZCA9IGlkO1xuICAgIGRvY3VtZW50LnVzZXIgPSBcIjFcIjtcbiAgICByZXR1cm4gdGhpcy5nZXQoaWQpLnRoZW4ocmVzdWx0ID0+IHtcbiAgICAgICAgZG9jdW1lbnQuX3JldiA9IHJlc3VsdC5fcmV2O1xuICAgICAgICByZXR1cm4gdGhpcy5kYXRhYmFzZS5wdXQoZG9jdW1lbnQpO1xuICAgIH0sIGVycm9yID0+IHtcbiAgICAgICAgaWYoZXJyb3Iuc3RhdHVzID09IFwiNDA0XCIpIHtcbiAgICAgICAgICAgIHJldHVybiB0aGlzLmRhdGFiYXNlLnB1dChkb2N1bWVudCk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICByZXR1cm4gbmV3IFByb21pc2UoKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuICAgICAgICAgICAgICAgIHJlamVjdChlcnJvcik7XG4gICAgICAgICAgICB9KTtcbiAgICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIHN5bmMocmVtb3RlOiBzdHJpbmcpIHtcbiAgICBsZXQgcmVtb3RlRGF0YWJhc2UgPSBuZXcgUG91Y2hEQihyZW1vdGUpO1xuICAgIHRoaXMuZGF0YWJhc2Uuc3luYyhyZW1vdGVEYXRhYmFzZSwge1xuICAgICAgICBsaXZlOiB0cnVlXG4gICAgfSkub24oXCJjaGFuZ2VcIiwgY2hhbmdlID0+IHtcbiAgICAgICAgdGhpcy5saXN0ZW5lci5lbWl0KGNoYW5nZSk7XG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgZ2V0Q2hhbmdlTGlzdGVuZXIoKSB7XG4gICAgcmV0dXJuIHRoaXMubGlzdGVuZXI7XG4gIH1cblxuICBwdWJsaWMgaW5pdCgpe1xuICAgICAgdGhpcy5zeW5jKFwiaHR0cDovL2xvY2FsaG9zdDo1OTg0L3NtYXJ0Ym9va1wiKTtcbiAgICAgIHRoaXMuZ2V0Q2hhbmdlTGlzdGVuZXIoKS5zdWJzY3JpYmUoZGF0YSA9PiB7XG4gICAgICAgIGZvcihsZXQgaSA9IDA7IGkgPCBkYXRhLmNoYW5nZS5kb2NzLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgICAgICB0aGlzLnpvbmUucnVuKCgpID0+IHtcbiAgICAgICAgICAgICAgICAvL3RoaXMucGVvcGxlLnB1c2goZGF0YS5jaGFuZ2UuZG9jc1tpXSk7XG4gICAgICAgICAgICB9KTtcbiAgICAgICAgfVxuICAgIH0pO1xuICB9XG5cbn1cbiJdfQ==